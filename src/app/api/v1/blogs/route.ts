import { NextRequest, NextResponse } from 'next/server';
import { verifyBlogApiToken } from '@/lib/blogApiAuth';
import { normalizeArticleSchemaInput } from '@/lib/blogSeoUtils';
import { createBlogPost } from '@/lib/cmsDb';
import type { FaqItem } from '@/types/cms';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 2 * 1024 * 1024; // 2 MB max payload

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

function strOrEmpty(val: unknown): string {
  return typeof val === 'string' ? val.trim() : '';
}

interface IncomingOpenGraphObject {
  title?: unknown;
  description?: unknown;
  image?: unknown;
  imageAlt?: unknown;
  type?: unknown;
  url?: unknown;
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
  // SEO Fields
  metaTitle?: unknown;
  metaDescription?: unknown;
  canonicalUrl?: unknown;
  canonical?: unknown;
  robotsTag?: unknown;
  robots?: unknown;
  ogTitle?: unknown;
  ogDescription?: unknown;
  ogImage?: unknown;
  ogImageAlt?: unknown;
  ogType?: unknown;
  ogUrl?: unknown;
  openGraph?: IncomingOpenGraphObject | null;
  articleSchema?: unknown;
  articleSchemaJson?: unknown;
}

/**
 * POST /api/v1/blogs
 * Token-authenticated endpoint for Claude Code to create blog posts directly in `draft` status,
 * including Canonical, Robots Tag, Open Graph tags, and Article JSON-LD Schema.
 */
export async function POST(request: NextRequest) {
  const authError = verifyBlogApiToken(request);
  if (authError) return authError;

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

  const title = strOrEmpty(body.title);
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

  const rawSchema =
    body.articleSchema !== undefined
      ? body.articleSchema
      : body.articleSchemaJson;
  const schemaCheck = normalizeArticleSchemaInput(rawSchema);
  if (!schemaCheck.ok) {
    return NextResponse.json(
      { ok: false, error: schemaCheck.error },
      { status: 400 }
    );
  }

  const sanitizedHtml = sanitizeArticleHtml(rawHtml);
  const subtitle = strOrEmpty(body.subtitle);
  const excerpt =
    strOrEmpty(body.excerpt) || subtitle || buildAutoExcerpt(sanitizedHtml);

  const coverImage =
    strOrEmpty(body.coverImage) || strOrEmpty(body.imageUrl);
  const coverImageAlt =
    strOrEmpty(body.coverImageAlt) || strOrEmpty(body.imageAlt) || title;

  const keyFacts = Array.isArray(body.keyFacts)
    ? body.keyFacts.map((item) => strOrEmpty(item)).filter(Boolean)
    : [];

  const faqs: FaqItem[] = Array.isArray(body.faqs)
    ? body.faqs
        .map((f) => {
          const obj = f as { question?: unknown; answer?: unknown } | null;
          return {
            question: strOrEmpty(obj?.question),
            answer: strOrEmpty(obj?.answer),
          };
        })
        .filter((f) => f.question && f.answer)
    : [];

  const publishedAtRaw = strOrEmpty(body.publishedAt);
  const publishedAt = /^\d{4}-\d{2}-\d{2}$/.test(publishedAtRaw)
    ? publishedAtRaw
    : new Date().toISOString().slice(0, 10);

  const ogNested =
    body.openGraph && typeof body.openGraph === 'object'
      ? body.openGraph
      : null;

  const canonicalUrl =
    strOrEmpty(body.canonicalUrl) || strOrEmpty(body.canonical);
  const robotsTag =
    strOrEmpty(body.robotsTag) || strOrEmpty(body.robots) || 'index, follow';
  const metaTitle = strOrEmpty(body.metaTitle);
  const metaDescription = strOrEmpty(body.metaDescription);
  const ogTitle = strOrEmpty(body.ogTitle) || strOrEmpty(ogNested?.title);
  const ogDescription =
    strOrEmpty(body.ogDescription) || strOrEmpty(ogNested?.description);
  const ogImage = strOrEmpty(body.ogImage) || strOrEmpty(ogNested?.image);
  const ogImageAlt =
    strOrEmpty(body.ogImageAlt) || strOrEmpty(ogNested?.imageAlt);
  const ogType =
    strOrEmpty(body.ogType) || strOrEmpty(ogNested?.type) || 'article';
  const ogUrl = strOrEmpty(body.ogUrl) || strOrEmpty(ogNested?.url);

  // Hard-enforced `status: 'draft'` — never publishes directly from token API
  const created = createBlogPost({
    slug: strOrEmpty(body.slug),
    title,
    subtitle,
    excerpt,
    category: strOrEmpty(body.category) || 'Workplace Security',
    coverImage,
    coverImageAlt,
    authorName: strOrEmpty(body.authorName) || 'GateShield Editorial Team',
    authorRole:
      strOrEmpty(body.authorRole) || 'Workplace Security & Operations',
    authorBio:
      strOrEmpty(body.authorBio) ||
      'The GateShield Editorial Team researches perimeter security, facility operations, and visitor compliance practices for modern workplaces.',
    readTime: strOrEmpty(body.readTime) || estimateReadTime(sanitizedHtml),
    keyFacts,
    contentHtml: sanitizedHtml,
    inlineCtaTitle:
      strOrEmpty(body.inlineCtaTitle) ||
      'See the Digital Records Your Gate Desk Could Be Producing',
    inlineCtaDescription:
      strOrEmpty(body.inlineCtaDescription) ||
      'Replace handwritten registers with 30-second CNIC scanning, instant WhatsApp host alerts, and live occupancy dashboards.',
    faqs,
    metaTitle,
    metaDescription,
    canonicalUrl,
    robotsTag,
    ogTitle,
    ogDescription,
    ogImage,
    ogImageAlt,
    ogType,
    ogUrl,
    articleSchemaJson: schemaCheck.json,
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
        canonicalUrl:
          created.canonicalUrl ||
          `https://gateshield.pro/blog/${created.slug}`,
        robotsTag: created.robotsTag,
        hasArticleSchema: Boolean(created.articleSchemaJson),
        publishedAt: created.publishedAt,
        createdAt: created.createdAt,
      },
    },
    { status: 201 }
  );
}
