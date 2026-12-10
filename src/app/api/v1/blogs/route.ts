import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { createBlogPost } from '@/lib/cmsDb';
import type { FaqItem } from '@/types/cms';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 2 * 1024 * 1024; // 2 MB max payload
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

function sanitizeArticleHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript\s*:/gi, '')
    .trim();
}

function stripHtmlToText(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function estimateReadTime(html: string): string {
  const words = stripHtmlToText(html)
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function buildAutoExcerpt(html: string): string {
  const firstParagraphMatch = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  const baseText = stripHtmlToText(firstParagraphMatch?.[1] || html);
  if (baseText.length <= 210) return baseText;
  return `${baseText.slice(0, 207).trimEnd()}...`;
}

interface IncomingDraftBlogPayload {
  title?: unknown;
  slug?: unknown;
  subtitle?: unknown;
  excerpt?: unknown;
  category?: unknown;
  coverImage?: unknown;
  imageUrl?: unknown;
  coverImageAlt?: unknown;
  imageAlt?: unknown;
  authorName?: unknown;
  authorRole?: unknown;
  authorBio?: unknown;
  readTime?: unknown;
  keyFacts?: unknown;
  contentHtml?: unknown;
  content?: unknown;
  inlineCtaTitle?: unknown;
  inlineCtaDescription?: unknown;
  faqs?: unknown;
  publishedAt?: unknown;
}

/**
 * POST /api/v1/blogs
 * Token-authenticated endpoint for Claude Code to create blog posts directly in `draft` status.
 */
export async function POST(request: NextRequest) {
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

  let rawBody = '';
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to read request body.' },
      { status: 400 }
    );
  }

  if (!rawBody || Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Empty or oversized request payload (max 2 MB).' },
      { status: 400 }
    );
  }

  let body: IncomingDraftBlogPayload;
  try {
    body = JSON.parse(rawBody) as IncomingDraftBlogPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const rawHtml =
    typeof body.contentHtml === 'string' && body.contentHtml.trim()
      ? body.contentHtml
      : typeof body.content === 'string'
        ? body.content
        : '';

  if (!title) {
    return NextResponse.json(
      { ok: false, error: 'Field "title" is required.' },
      { status: 400 }
    );
  }

  if (!rawHtml.trim()) {
    return NextResponse.json(
      { ok: false, error: 'Field "contentHtml" (HTML string) is required.' },
      { status: 400 }
    );
  }

  const sanitizedHtml = sanitizeArticleHtml(rawHtml);
  const subtitle =
    typeof body.subtitle === 'string' ? body.subtitle.trim() : '';
  const excerpt =
    typeof body.excerpt === 'string' && body.excerpt.trim()
      ? body.excerpt.trim()
      : subtitle || buildAutoExcerpt(sanitizedHtml);

  const coverImage =
    typeof body.coverImage === 'string' && body.coverImage.trim()
      ? body.coverImage.trim()
      : typeof body.imageUrl === 'string'
        ? body.imageUrl.trim()
        : '';

  const coverImageAlt =
    typeof body.coverImageAlt === 'string' && body.coverImageAlt.trim()
      ? body.coverImageAlt.trim()
      : typeof body.imageAlt === 'string' && body.imageAlt.trim()
        ? body.imageAlt.trim()
        : title;

  const keyFacts = Array.isArray(body.keyFacts)
    ? body.keyFacts
        .map((item) => (typeof item === 'string' ? item.trim() : ''))
        .filter(Boolean)
    : [];

  const faqs: FaqItem[] = Array.isArray(body.faqs)
    ? body.faqs
        .map((f) => {
          const obj = f as { question?: unknown; answer?: unknown } | null;
          return {
            question:
              typeof obj?.question === 'string' ? obj.question.trim() : '',
            answer: typeof obj?.answer === 'string' ? obj.answer.trim() : '',
          };
        })
        .filter((f) => f.question && f.answer)
    : [];

  const publishedAtRaw =
    typeof body.publishedAt === 'string' ? body.publishedAt.trim() : '';
  const publishedAt = /^\d{4}-\d{2}-\d{2}$/.test(publishedAtRaw)
    ? publishedAtRaw
    : new Date().toISOString().slice(0, 10);

  // Hard-enforced `status: 'draft'` — never publishes directly from token API
  const created = createBlogPost({
    slug: typeof body.slug === 'string' ? body.slug.trim() : '',
    title,
    subtitle,
    excerpt,
    category:
      typeof body.category === 'string' && body.category.trim()
        ? body.category.trim()
        : 'Workplace Security',
    coverImage,
    coverImageAlt,
    authorName:
      typeof body.authorName === 'string' && body.authorName.trim()
        ? body.authorName.trim()
        : 'GateShield Editorial Team',
    authorRole:
      typeof body.authorRole === 'string' && body.authorRole.trim()
        ? body.authorRole.trim()
        : 'Workplace Security & Operations',
    authorBio:
      typeof body.authorBio === 'string' && body.authorBio.trim()
        ? body.authorBio.trim()
        : 'The GateShield Editorial Team researches perimeter security, facility operations, and visitor compliance practices for modern workplaces.',
    readTime:
      typeof body.readTime === 'string' && body.readTime.trim()
        ? body.readTime.trim()
        : estimateReadTime(sanitizedHtml),
    keyFacts,
    contentHtml: sanitizedHtml,
    inlineCtaTitle:
      typeof body.inlineCtaTitle === 'string' && body.inlineCtaTitle.trim()
        ? body.inlineCtaTitle.trim()
        : 'See the Digital Records Your Gate Desk Could Be Producing',
    inlineCtaDescription:
      typeof body.inlineCtaDescription === 'string' &&
      body.inlineCtaDescription.trim()
        ? body.inlineCtaDescription.trim()
        : 'Replace handwritten registers with 30-second CNIC scanning, instant WhatsApp host alerts, and live occupancy dashboards.',
    faqs,
    status: 'draft',
    publishedAt,
  });

  return NextResponse.json(
    {
      ok: true,
      message: 'Blog post saved in draft mode.',
      blog: {
        id: created.id,
        slug: created.slug,
        title: created.title,
        category: created.category,
        status: created.status,
        readTime: created.readTime,
        coverImage: created.coverImage,
        publishedAt: created.publishedAt,
        createdAt: created.createdAt,
      },
    },
    { status: 201 }
  );
}
