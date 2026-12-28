import type { Metadata } from 'next';
import type { ProductPageConfig } from '@/types/productPage';

const SITE_ORIGIN = 'https://gateshield.pro';

export function buildProductMetadata(config: ProductPageConfig): Metadata {
  const pageUrl = `${SITE_ORIGIN}/${config.slug}`;
  const ogUrl = config.seo.ogImage.startsWith('http')
    ? config.seo.ogImage
    : `${SITE_ORIGIN}${config.seo.ogImage.replace(/ /g, '%20')}`;

  return {
    title: config.seo.title,
    description: config.seo.description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      siteName: 'GateShield',
      locale: 'en_US',
      title: config.seo.title,
      description: config.seo.description,
      images: [
        {
          url: ogUrl,
          width: 1600,
          height: 1000,
          alt: config.seo.ogAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: config.seo.title,
      description: config.seo.description,
      images: [
        {
          url: ogUrl,
          alt: config.seo.ogAlt,
        },
      ],
    },
  };
}

export function buildProductSchemas(config: ProductPageConfig) {
  const pageUrl = `${SITE_ORIGIN}/${config.slug}`;
  const ogUrl = config.seo.ogImage.startsWith('http')
    ? config.seo.ogImage
    : `${SITE_ORIGIN}${config.seo.ogImage.replace(/ /g, '%20')}`;

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: `GateShield — ${config.breadcrumbLabel}`,
        operatingSystem: 'Web, Android, iOS',
        applicationCategory: 'BusinessApplication',
        description: config.seo.description,
        url: pageUrl,
        image: ogUrl,
        featureList: config.seo.featureList,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: config.breadcrumbLabel,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: config.howItWorks.title,
    description: config.howItWorks.subtitle,
    step: config.howItWorks.steps.map((s) => ({
      '@type': 'HowToStep',
      position: s.number,
      name: s.title,
      text: s.description,
      url: `${pageUrl}#step-${s.number}`,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faqs.categories.flatMap((cat) =>
      cat.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      }))
    ),
  };

  return { softwareSchema, howToSchema, faqSchema };
}
