import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const failedAuthByIp = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    'unknown'
  );
}

function isIpRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = failedAuthByIp.get(ip);
  if (!entry || entry.resetAt < now) return false;
  return entry.count >= 15;
}

function recordFailedAuth(ip: string): void {
  const now = Date.now();
  const entry = failedAuthByIp.get(ip);
  if (!entry || entry.resetAt < now) {
    failedAuthByIp.set(ip, { count: 1, resetAt: now + 5 * 60 * 1000 });
    return;
  }
  entry.count += 1;
}

function safeCompareTokens(provided: string, expected: string): boolean {
  const hashA = crypto.createHash('sha256').update(provided).digest();
  const hashB = crypto.createHash('sha256').update(expected).digest();
  return (
    crypto.timingSafeEqual(hashA, hashB) && provided.length === expected.length
  );
}

function extractToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization')?.trim();
  if (authHeader && /^bearer\s+/i.test(authHeader)) {
    const token = authHeader.replace(/^bearer\s+/i, '').trim();
    if (token) return token;
  }

  const apiKeyHeader = request.headers.get('x-api-key')?.trim();
  if (apiKeyHeader) return apiKeyHeader;

  return null;
}

/**
 * Validates `BLOG_API_TOKEN` on incoming v1 API requests.
 * Returns `null` when authorized, or a `NextResponse` error (`401`/`429`/`503`) when rejected.
 */
export function verifyBlogApiToken(request: NextRequest): NextResponse | null {
  const configuredToken = process.env.BLOG_API_TOKEN?.trim();
  if (!configuredToken) {
    return NextResponse.json(
      {
        ok: false,
        error: 'BLOG_API_TOKEN is not configured on the server.',
      },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(request);
  if (isIpRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many failed authentication attempts. Try again later.',
      },
      { status: 429 }
    );
  }

  const providedToken = extractToken(request);
  if (!providedToken || !safeCompareTokens(providedToken, configuredToken)) {
    recordFailedAuth(clientIp);
    return NextResponse.json(
      {
        ok: false,
        error:
          'Unauthorized. Provide a valid token via Authorization: Bearer <token>.',
      },
      { status: 401 }
    );
  }

  return null;
}
