export type PublishStatus = 'published' | 'draft';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogSeoFields {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  robotsTag: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: string;
  ogUrl: string;
  articleSchemaJson: string;
}

export interface BlogPost extends BlogSeoFields {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  coverImage: string;
  coverImageAlt: string;
  authorName: string;
  authorRole: string;
  authorBio: string;
  readTime: string;
  keyFacts: string[];
  contentHtml: string;
  inlineCtaTitle: string;
  inlineCtaDescription: string;
  faqs: FaqItem[];
  status: PublishStatus;
  publishedAt: string;
  updatedAt: string;
  createdAt: string;
}

export type BlogPostInput = Omit<
  BlogPost,
  'id' | 'createdAt' | 'updatedAt' | keyof BlogSeoFields
> &
  Partial<BlogSeoFields>;

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudyChallenge {
  title: string;
  description: string;
}

export interface CaseStudyTransformationRow {
  before: string;
  after: string;
}

export interface CaseStudyResultItem {
  title: string;
  summary: string;
  bullets: string[];
}

export interface CaseStudyPersonaItem {
  title: string;
  description: string;
}

export interface CaseStudySnapshot {
  locations: string;
  plan: string;
  keyContact: string;
  checkInType: string;
  automation: string;
}

export interface CaseStudy {
  id: number;
  slug: string;
  title: string;
  companyName: string;
  companyMonogram: string;
  industry: string;
  location: string;
  planBadge: string;
  summary: string;
  coverImage: string;
  clientLogo: string;
  isFeatured: boolean;
  snapshot: CaseStudySnapshot;
  heroStats: CaseStudyStat[];
  contextText: string;
  aboutCompanyText: string;
  challengesIntro: string;
  challenges: CaseStudyChallenge[];
  solutionText: string;
  implementationChecklist: string[];
  transformationRows: CaseStudyTransformationRow[];
  resultsIntro: string;
  results: CaseStudyResultItem[];
  quoteText: string;
  quoteAuthor: string;
  quoteRole: string;
  idealFor: CaseStudyPersonaItem[];
  faqs: FaqItem[];
  status: PublishStatus;
  publishedAt: string;
  updatedAt: string;
  createdAt: string;
}

export type CaseStudyInput = Omit<CaseStudy, 'id' | 'createdAt' | 'updatedAt'>;
