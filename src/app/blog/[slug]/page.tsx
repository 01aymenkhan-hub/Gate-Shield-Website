import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/common/PageShell';
import { BlogDetailClient } from '@/components/blog/BlogDetailClient';
import {
  getBlogPostBySlug,
  listBlogPosts,
  listCaseStudies,
} from '@/lib/cmsDb';
import { prepareBlogContent } from '@/lib/blogUtils';

export const dynamic = 'force-dynamic';

export async function generateMetadata(context: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await context.params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | GateShield' };
  }

  return {
    title: `${post.title} | GateShield Blog`,
    description: post.excerpt || post.subtitle || post.title,
  };
}

export default async function BlogDetailPage(context: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await context.params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { html: preparedHtml, toc } = prepareBlogContent(post.contentHtml);
  const relatedPosts = listBlogPosts({ includeDrafts: false })
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  const featuredCaseStudy =
    listCaseStudies({ includeDrafts: false })[0] || null;

  return (
    <PageShell>
      <BlogDetailClient
        post={post}
        preparedHtml={preparedHtml}
        toc={toc}
        relatedPosts={relatedPosts}
        featuredCaseStudy={featuredCaseStudy}
      />
    </PageShell>
  );
}
