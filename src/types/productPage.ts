export type ProductIconName =
  | 'shield'
  | 'scan'
  | 'qr'
  | 'bell'
  | 'badge'
  | 'chart'
  | 'building'
  | 'calendar'
  | 'package'
  | 'truck'
  | 'users'
  | 'crown'
  | 'clock'
  | 'check'
  | 'alert'
  | 'file'
  | 'lock'
  | 'globe'
  | 'layers'
  | 'zap'
  | 'camera'
  | 'car'
  | 'clipboard'
  | 'factory'
  | 'hospital'
  | 'briefcase'
  | 'hardhat'
  | 'key'
  | 'mail'
  | 'smartphone';

export interface ProductModuleLink {
  title: string;
  description: string;
  href: string;
  icon: ProductIconName;
}

export interface ProductFeatureTab {
  id: string;
  tabLabel: string;
  icon: ProductIconName;
  heading: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  screenUrl: string;
}

export interface ProductCardItem {
  title: string;
  subtitle?: string;
  description: string;
  icon: ProductIconName;
  tag?: string;
  badges?: string[];
  actionLabel?: string;
}

export interface ProductComparisonRow {
  criterion: string;
  manual: string;
  gateshield: string;
}

export interface ProductFaqCategory {
  id: string;
  label: string;
  icon: 'info' | 'device' | 'shield' | 'pricing';
  items: {
    question: string;
    answer: string;
  }[];
}

export interface ProductPageConfig {
  slug: string;
  breadcrumbLabel: string;
  seo: {
    title: string;
    description: string;
    ogImage: string;
    ogAlt: string;
    featureList: string;
  };
  hero: {
    eyebrow: string;
    headingPrefix: string;
    headingAccent: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    metricsLine: { strong: string; text: string }[];
    sectors: string[];
    heroImage: string;
    heroImageAlt: string;
    heroUrl: string;
    chipTop: { title: string; sub: string };
    chipBottom: { title: string; sub: string };
  };
  statsBar?: {
    placement: 'after-hero' | 'after-problems';
    items: { value: string; label: string }[];
  };
  explainer?: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    theme: 'dark' | 'light';
    image?: string;
    imageAlt?: string;
    screenUrl?: string;
    guideLink?: { label: string; href: string };
  };
  problems?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    columns: 3 | 6;
    cards: ProductCardItem[];
    bottomNote?: string;
  };
  solutionSplit?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bullets: string[];
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    screenUrl: string;
    previewStats: { value: string; label: string }[];
  };
  featureTabs?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: ProductFeatureTab[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      phase: string;
      title: string;
      description: string;
    }[];
    ctaRow?: boolean;
  };
  capabilitiesGrid?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    columns: 3 | 4;
    surface: 'light' | 'white';
    cards: ProductCardItem[];
  };
  comparisonTable?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    manualHeader: string;
    gateshieldHeader: string;
    rows: ProductComparisonRow[];
  };
  reportsOrCompliance?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    columns: 3 | 4;
    surface: 'dark' | 'light' | 'white';
    cards: ProductCardItem[];
  };
  industries: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: ProductCardItem[];
  };
  connectedPlatform: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    modules: ProductModuleLink[];
  };
  scalingOrWhyGrid?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: ProductCardItem[];
  };
  faqs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: ProductFaqCategory[];
  };
  finalCta: {
    title: string;
    subtitle: string;
    primaryLabel: string;
    secondaryLabel: string;
    ctaPosition?: 'before-faq' | 'after-faq';
  };
}
