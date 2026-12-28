import type { Metadata } from 'next';
import { PageShell } from '@/components/common/PageShell';
import { VisitorManagementClient } from '@/components/products/VisitorManagementClient';
import { visitorManagementData } from '@/data/visitorManagementData';

const PAGE_URL = 'https://gateshield.pro/visitor-management-system';
const PAGE_TITLE =
  'Visitor Management System for Offices & Workplaces | GateShield';
const PAGE_DESCRIPTION =
  'Replace paper registers with GateShield visitor management software. Scan CNICs and IDs in 30 seconds, issue QR badges, notify hosts, and monitor real-time gate occupancy.';
const OG_IMAGE = 'https://gateshield.pro/images/vms/dashboard-dark.webp';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: 'GateShield',
    locale: 'en_US',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1600,
        height: 1000,
        alt: 'GateShield Visitor Management System Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        alt: 'GateShield Visitor Management System Dashboard',
      },
    ],
  },
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      name: 'GateShield — Visitor Management System',
      operatingSystem: 'Web, Android, iOS',
      applicationCategory: 'BusinessApplication',
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      image: OG_IMAGE,
      offers: [
        {
          '@type': 'Offer',
          name: 'Starter',
          price: '9950',
          priceCurrency: 'PKR',
          description:
            'Single location, 250 check-ins/month, CNIC scanning, QR passes, and vehicle entries.',
        },
        {
          '@type': 'Offer',
          name: 'Premium',
          price: '14950',
          priceCurrency: 'PKR',
          description:
            'Up to 2 locations, 500 check-ins/month, WhatsApp integration, meeting rooms, and CSV exports.',
        },
      ],
      featureList:
        'CNIC & Driving Licence Scanning, QR Code Visitor Badges, Live Occupancy Dashboard, Instant Host Notifications, Separate Workplace Registers, Visitor Blacklisting, Multi-Gate Management, Security Audit Logs',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://gateshield.pro/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Visitor Management System',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How GateShield Visitor Management System Works',
  description: visitorManagementData.howItWorks.subtitle,
  step: visitorManagementData.howItWorks.steps.map((s) => ({
    '@type': 'HowToStep',
    position: s.number,
    name: s.title,
    text: s.description,
    url: `${PAGE_URL}#step-${s.number}`,
  })),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: visitorManagementData.faqs.categories.flatMap((cat) =>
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

export default function VisitorManagementSystemPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <VisitorManagementClient />
    </PageShell>
  );
}
