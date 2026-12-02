import type { Metadata } from 'next';
import { PageShell } from '@/components/common/PageShell';
import { CaseStudiesListingClient } from '@/components/case-studies/CaseStudiesListingClient';
import { listCaseStudies } from '@/lib/cmsDb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Case Studies — Real Workplace Security Results | GateShield',
  description:
    'Discover how factories, corporate towers, hospitals, and warehouses replaced paper registers with GateShield.',
};

export default function CaseStudiesPage() {
  const caseStudies = listCaseStudies({ includeDrafts: false });

  return (
    <PageShell>
      <CaseStudiesListingClient caseStudies={caseStudies} />
    </PageShell>
  );
}
