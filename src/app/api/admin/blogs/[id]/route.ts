import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { normalizeArticleSchemaInput } from '@/lib/blogSeoUtils';
import {
  deleteBlogPost,
  getBlogPostById,
  updateBlogPost,
} from '@/lib/cmsDb';
import type { BlogPostInput } from '@/types/cms';

export const runtime = 'nodejs';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  const post = getBlogPostById(numericId);
  if (!post) {
    return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
  }
  return NextResponse.json({ ok: true, post });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  let body: (Partial<BlogPostInput> & { articleSchema?: unknown }) | null =
    null;
  try {
    body = (await request.json()) as Partial<BlogPostInput> & {
      articleSchema?: unknown;
    };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  if (!body?.title || !String(body.title).trim()) {
    return NextResponse.json(
      { error: 'Blog title is required.' },
      { status: 400 }
    );
  }

  const schemaCheck = normalizeArticleSchemaInput(
    body.articleSchemaJson ?? body.articleSchema
  );
  if (!schemaCheck.ok) {
    return NextResponse.json({ error: schemaCheck.error }, { status: 400 });
  }

  const post = updateBlogPost(numericId, {
    slug: String(body.slug || ''),
    title: String(body.title),
    subtitle: String(body.subtitle || ''),
    excerpt: String(body.excerpt || ''),
    category: String(body.category || 'General'),
    coverImage: String(body.coverImage || ''),
    coverImageAlt: String(body.coverImageAlt || ''),
    authorName: String(body.authorName || 'GateShield Editorial Team'),
    authorRole: String(body.authorRole || ''),
    authorBio: String(body.authorBio || ''),
    readTime: String(body.readTime || '5 min read'),
    keyFacts: Array.isArray(body.keyFacts)
      ? body.keyFacts.map((s) => String(s).trim()).filter(Boolean)
      : [],
    contentHtml: String(body.contentHtml || ''),
    inlineCtaTitle: String(body.inlineCtaTitle || ''),
    inlineCtaDescription: String(body.inlineCtaDescription || ''),
    faqs: Array.isArray(body.faqs)
      ? body.faqs
          .map((f) => ({
            question: String(f?.question || '').trim(),
            answer: String(f?.answer || '').trim(),
          }))
          .filter((f) => f.question && f.answer)
      : [],
    metaTitle: String(body.metaTitle || ''),
    metaDescription: String(body.metaDescription || ''),
    canonicalUrl: String(body.canonicalUrl || ''),
    robotsTag: String(body.robotsTag || 'index, follow'),
    ogTitle: String(body.ogTitle || ''),
    ogDescription: String(body.ogDescription || ''),
    ogImage: String(body.ogImage || ''),
    ogImageAlt: String(body.ogImageAlt || ''),
    ogType: String(body.ogType || 'article'),
    ogUrl: String(body.ogUrl || ''),
    articleSchemaJson: schemaCheck.json,
    status: body.status === 'draft' ? 'draft' : 'published',
    publishedAt: String(
      body.publishedAt || new Date().toISOString().slice(0, 10)
    ),
  });

  if (!post) {
    return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
  }

  return NextResponse.json({ ok: true, post });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  const deleted = deleteBlogPost(numericId);
  if (!deleted) {
    return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
