import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/common/PageShell';
import { CaseStudyDetailClient } from '@/components/case-studies/CaseStudyDetailClient';
import { getCaseStudyBySlug, listCaseStudies } from '@/lib/cmsDb';

export const dynamic = 'force-dynamic';

export async function generateMetadata(context: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await context.params;
  const caseStudy = getCaseStudyBySlug(slug);
  if (!caseStudy) {
    return { title: 'Case Study Not Found | GateShield' };
  }

  return {
    title: `${caseStudy.companyName} Case Study — ${caseStudy.title} | GateShield`,
    description: caseStudy.summary || caseStudy.title,
  };
}

export default async function CaseStudyDetailPage(context: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await context.params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const moreStudies = listCaseStudies({ includeDrafts: false })
    .filter((cs) => cs.id !== caseStudy.id)
    .slice(0, 3);

  return (
    <PageShell>
      <CaseStudyDetailClient
        caseStudy={caseStudy}
        moreStudies={moreStudies}
      />
    </PageShell>
  );
}
