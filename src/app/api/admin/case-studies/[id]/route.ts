import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import {
  deleteCaseStudy,
  getCaseStudyById,
  updateCaseStudy,
} from '@/lib/cmsDb';
import type { CaseStudyInput } from '@/types/cms';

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

  const caseStudy = getCaseStudyById(numericId);
  if (!caseStudy) {
    return NextResponse.json(
      { error: 'Case study not found' },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true, caseStudy });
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

  let body: Partial<CaseStudyInput> | null = null;
  try {
    body = (await request.json()) as Partial<CaseStudyInput>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  if (!body?.title?.trim() || !body?.companyName?.trim()) {
    return NextResponse.json(
      { error: 'Title and Company Name are required.' },
      { status: 400 }
    );
  }

  const updated = updateCaseStudy(numericId, {
    slug: String(body.slug || ''),
    title: String(body.title),
    companyName: String(body.companyName),
    companyMonogram: String(body.companyMonogram || ''),
    industry: String(body.industry || 'Enterprise'),
    location: String(body.location || ''),
    planBadge: String(body.planBadge || ''),
    summary: String(body.summary || ''),
    coverImage: String(body.coverImage || ''),
    clientLogo: String(body.clientLogo || ''),
    isFeatured: Boolean(body.isFeatured),
    snapshot: {
      locations: String(body.snapshot?.locations || ''),
      plan: String(body.snapshot?.plan || ''),
      keyContact: String(body.snapshot?.keyContact || ''),
      checkInType: String(body.snapshot?.checkInType || ''),
      automation: String(body.snapshot?.automation || ''),
    },
    heroStats: Array.isArray(body.heroStats)
      ? body.heroStats
          .map((s) => ({
            value: String(s?.value || '').trim(),
            label: String(s?.label || '').trim(),
          }))
          .filter((s) => s.value && s.label)
      : [],
    contextText: String(body.contextText || ''),
    aboutCompanyText: String(body.aboutCompanyText || ''),
    challengesIntro: String(body.challengesIntro || ''),
    challenges: Array.isArray(body.challenges)
      ? body.challenges
          .map((c) => ({
            title: String(c?.title || '').trim(),
            description: String(c?.description || '').trim(),
          }))
          .filter((c) => c.title)
      : [],
    solutionText: String(body.solutionText || ''),
    implementationChecklist: Array.isArray(body.implementationChecklist)
      ? body.implementationChecklist.map((s) => String(s).trim()).filter(Boolean)
      : [],
    transformationRows: Array.isArray(body.transformationRows)
      ? body.transformationRows
          .map((r) => ({
            before: String(r?.before || '').trim(),
            after: String(r?.after || '').trim(),
          }))
          .filter((r) => r.before || r.after)
      : [],
    resultsIntro: String(body.resultsIntro || ''),
    results: Array.isArray(body.results)
      ? body.results
          .map((r) => ({
            title: String(r?.title || '').trim(),
            summary: String(r?.summary || '').trim(),
            bullets: Array.isArray(r?.bullets)
              ? r.bullets.map((b) => String(b).trim()).filter(Boolean)
              : [],
          }))
          .filter((r) => r.title)
      : [],
    quoteText: String(body.quoteText || ''),
    quoteAuthor: String(body.quoteAuthor || ''),
    quoteRole: String(body.quoteRole || ''),
    idealFor: Array.isArray(body.idealFor)
      ? body.idealFor
          .map((p) => ({
            title: String(p?.title || '').trim(),
            description: String(p?.description || '').trim(),
          }))
          .filter((p) => p.title)
      : [],
    faqs: Array.isArray(body.faqs)
      ? body.faqs
          .map((f) => ({
            question: String(f?.question || '').trim(),
            answer: String(f?.answer || '').trim(),
          }))
          .filter((f) => f.question && f.answer)
      : [],
    status: body.status === 'draft' ? 'draft' : 'published',
    publishedAt: String(body.publishedAt || new Date().toISOString().slice(0, 10)),
  });

  if (!updated) {
    return NextResponse.json(
      { error: 'Case study not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, caseStudy: updated });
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

  const deleted = deleteCaseStudy(numericId);
  if (!deleted) {
    return NextResponse.json(
      { error: 'Case study not found' },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true });
}
