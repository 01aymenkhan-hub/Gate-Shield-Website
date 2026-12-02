import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'gateshield_admin_session';
const SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60; // 7 days

export function getAdminCredentials(): {
  username: string;
  password: string;
  secret: string;
} {
  const username = (process.env.ADMIN_USERNAME || 'admin').trim();
  const password = (
    process.env.ADMIN_PASSWORD || 'GateShield@Admin2026'
  ).trim();
  const secret = (
    process.env.ADMIN_SESSION_SECRET ||
    crypto
      .createHash('sha256')
      .update(`gateshield-cms-secret::${username}::${password}`)
      .digest('hex')
  ).trim();

  return { username, password, secret };
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB) && a.length === b.length;
}

export function verifyAdminCredentials(
  inputUser: string,
  inputPass: string
): boolean {
  const { username, password } = getAdminCredentials();
  const userMatch = safeEqualStrings(inputUser.trim(), username);
  const passMatch = safeEqualStrings(inputPass, password);
  return userMatch && passMatch;
}

export function createAdminSessionToken(username: string): string {
  const { secret } = getAdminCredentials();
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS;
  const payload = Buffer.from(
    JSON.stringify({ sub: username, exp }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string | undefined | null
): { valid: boolean; username?: string } {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return { valid: false };
  }

  const [payload, sig] = token.split('.');
  if (!payload || !sig) return { valid: false };

  const { username, secret } = getAdminCredentials();
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  if (!safeEqualStrings(sig, expectedSig)) {
    return { valid: false };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { sub?: string; exp?: number };

    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }
    if (!parsed.sub || !safeEqualStrings(parsed.sub, username)) {
      return { valid: false };
    }

    return { valid: true, username: parsed.sub };
  } catch {
    return { valid: false };
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token).valid;
}

export function getAdminCookieOptions(isHttps = false) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: isHttps,
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}
