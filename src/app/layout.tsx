import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import '@/styles/globals.css';
import { CurrencyProvider } from '@/components/common/CurrencyProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Modern Workplace Visitor & Security Management | GateShield',
  description:
    'Simplify visitor management and workplace security with GateShield. Manage visitor check-ins, digital records, QR-based access and workplace entry efficiently',
  icons: {
    icon: [
      { url: '/favicon-32x32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png?v=2', sizes: '48x48', type: 'image/png' },
      {
        url: '/android-chrome-192x192.png?v=2',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        url: '/android-chrome-512x512.png?v=2',
        sizes: '512x512',
        type: 'image/png',
      },
      { url: '/favicon-16x16.png?v=2', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico?v=2', sizes: 'any' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: [
      {
        url: '/apple-touch-icon.png?v=2',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://gateshield.pro/#organization',
  name: 'GateShield',
  url: 'https://gateshield.pro/',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://gateshield.pro/#website',
  name: 'GateShield',
  url: 'https://gateshield.pro/',
  publisher: {
    '@id': 'https://gateshield.pro/#organization',
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://gateshield.pro/#webpage',
  url: 'https://gateshield.pro/',
  name: 'GateShield - Visitor Management Software',
  description:
    'Manage visitors, employees, contractors and workplace access with GateShield visitor management software.',
  isPartOf: {
    '@id': 'https://gateshield.pro/#website',
  },
  about: {
    '@id': 'https://gateshield.pro/#software',
  },
  publisher: {
    '@id': 'https://gateshield.pro/#organization',
  },
  inLanguage: 'en',
};

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': 'https://gateshield.pro/#software',
  name: 'GateShield',
  url: 'https://gateshield.pro/',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Visitor Management Software',
  operatingSystem: 'Web Browser',
  description:
    'GateShield is a visitor management and workplace security software platform that helps businesses manage visitors, employees, contractors, deliveries and workplace access.',
  publisher: {
    '@id': 'https://gateshield.pro/#organization',
  },
  featureList: [
    'Visitor Management',
    'Employee Management',
    'Contractor Management',
    'QR Code Visitor Passes',
    'CNIC Scanning',
    'Visitor Photo Capture',
    'Meeting Room Management',
    'Mail Management',
    'Warehouse Gate Management',
    'Vehicle Entry Management',
    'VIP Guest Management',
    'Multi-Location Management',
  ],
};

const offerCatalogSchema = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  '@id': 'https://gateshield.pro/#pricing',
  name: 'GateShield Pricing Plans',
  url: 'https://gateshield.pro/',
  itemListElement: [
    {
      '@type': 'Offer',
      name: 'GateShield Starter Plan',
      price: '9950',
      priceCurrency: 'PKR',
      description:
        'GateShield Starter visitor management software plan, billed monthly.',
      url: 'https://gateshield.pro/',
      itemOffered: {
        '@type': 'Service',
        name: 'GateShield Starter',
        provider: {
          '@id': 'https://gateshield.pro/#organization',
        },
      },
    },
    {
      '@type': 'Offer',
      name: 'GateShield Premium Plan',
      price: '14950',
      priceCurrency: 'PKR',
      description:
        'GateShield Premium visitor management software plan, billed monthly.',
      url: 'https://gateshield.pro/',
      itemOffered: {
        '@type': 'Service',
        name: 'GateShield Premium',
        provider: {
          '@id': 'https://gateshield.pro/#organization',
        },
      },
    },
    {
      '@type': 'Offer',
      name: 'GateShield Enterprise Plan',
      description:
        'Custom monthly pricing based on enterprise requirements. Contact GateShield for a quotation.',
      url: 'https://gateshield.pro/',
      itemOffered: {
        '@type': 'Service',
        name: 'GateShield Enterprise',
        provider: {
          '@id': 'https://gateshield.pro/#organization',
        },
      },
    },
  ],
};

const jsonLdSchemas = [
  organizationSchema,
  websiteSchema,
  webPageSchema,
  softwareApplicationSchema,
  offerCatalogSchema,
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <meta
          name="google-site-verification"
          content="xImCa-hI_mJ5VJ1Y3IDGQvA8od42uJwlWCPSIyP4NRc"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PLJFC4DC"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
        {jsonLdSchemas.map((schema) => (
          <script
            key={schema['@id']}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema, null, 2),
            }}
          />
        ))}
      </head>
      <body>
        <CurrencyProvider>{children}</CurrencyProvider>
      </body>
    </html>
  );
}
