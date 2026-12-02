import type { Metadata } from 'next';
import { PageShell } from '@/components/common/PageShell';
import { CtaFold } from '@/components/folds/Fold9Cta/CtaFold';
import { BlogListingClient } from '@/components/blog/BlogListingClient';
import { listBlogPosts } from '@/lib/cmsDb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog — Workplace Security & Visitor Management Insights | GateShield',
  description:
    'Practical guides, compliance checklists, and workplace security insights from the GateShield editorial team.',
};

export default function BlogListingPage() {
  const posts = listBlogPosts({ includeDrafts: false });

  return (
    <PageShell>
      <BlogListingClient posts={posts} />
      <CtaFold />
    </PageShell>
  );
}
