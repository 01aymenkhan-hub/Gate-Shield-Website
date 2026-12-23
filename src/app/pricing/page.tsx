import type { Metadata } from 'next';
import { PageShell } from '@/components/common/PageShell';
import { PricingPageClient } from '@/components/pricing/PricingPageClient';
import { PRICING_FAQ_CATEGORIES } from '@/data/pricingPageData';

const SITE_URL = 'https://gateshield.pro';
const PAGE_URL = `${SITE_URL}/pricing`;

export const metadata: Metadata = {
  title: 'Pricing & Plans — Visitor & Workplace Management | GateShield',
  description:
    'Transparent GateShield pricing for standalone Visitor Management or the Full 7-Module Workplace Suite. Compare Starter, Premium, and Enterprise plans in PKR, USD, AED, SAR, GBP, and EUR.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'GateShield Pricing & Plans — Transparent Workplace Security Pricing',
    description:
      'Start with Visitor Management on its own or bundle all 7 GateShield modules. Pay monthly or save up to 30% with annual billing.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'GateShield',
    images: [
      {
        url: `${SITE_URL}/images/vms/dashboard-dark.webp`,
        width: 1600,
        height: 1000,
        alt: 'GateShield Pricing & Workplace Management Suite',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GateShield Pricing & Plans',
    description:
      'Compare GateShield Starter, Premium, and Enterprise plans with live multi-currency conversion and an interactive capacity calculator.',
    images: [`${SITE_URL}/images/vms/dashboard-dark.webp`],
  },
};

export default function PricingPage() {
  const allFaqs = PRICING_FAQ_CATEGORIES.flatMap((cat) => cat.items);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'GateShield Workplace & Visitor Management System',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        url: PAGE_URL,
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'PKR',
          lowPrice: '7000',
          highPrice: '32000',
          offerCount: '6',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Pricing', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: allFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PricingPageClient />
    </PageShell>
  );
}
