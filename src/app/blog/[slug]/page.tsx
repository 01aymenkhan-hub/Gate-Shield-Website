import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/common/PageShell';
import { BlogDetailClient } from '@/components/blog/BlogDetailClient';
import { toAbsoluteGateShieldUrl } from '@/lib/blogSeoUtils';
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

  const defaultCanonical = `https://gateshield.pro/blog/${post.slug}`;
  const canonicalUrl = post.canonicalUrl || defaultCanonical;
  const metaTitle = post.metaTitle || `${post.title} | GateShield Blog`;
  const metaDescription =
    post.metaDescription || post.excerpt || post.subtitle || post.title;
  const robotsValue = post.robotsTag || 'index, follow';

  const ogTitle = post.ogTitle || metaTitle;
  const ogDescription = post.ogDescription || metaDescription;
  const ogUrl = post.ogUrl || canonicalUrl;
  const ogType = post.ogType === 'website' ? 'website' : 'article';
  const ogImageUrl = toAbsoluteGateShieldUrl(
    post.ogImage || post.coverImage || '/images/Home Page Banner.webp'
  );
  const ogImageAlt = post.ogImageAlt || post.coverImageAlt || post.title;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: robotsValue,
    openGraph: {
      type: ogType,
      url: ogUrl,
      siteName: 'GateShield',
      locale: 'en_US',
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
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
      {post.articleSchemaJson && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: post.articleSchemaJson }}
        />
      )}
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
