import { ActivePage } from '../types';

export type GlobalArticleCategory =
  | 'Templates & Guides'
  | 'Payments & Records'
  | 'Landlords'
  | 'Tenants';

export interface ArticleTable {
  headers: string[];
  rows: string[][];
}

export interface ArticleSampleReceipt {
  title: string;
  lines: { label: string; value: string }[];
  note?: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: string[];
  table?: ArticleTable;
  sampleReceipt?: ArticleSampleReceipt;
  callout?: { title: string; body: string; tone?: 'info' | 'warning' | 'tip' };
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleSource {
  label: string;
  url: string;
  jurisdiction?: string;
}

export interface GlobalArticle {
  id: ActivePage;
  filename: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: GlobalArticleCategory;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: 'Informational' | 'Transactional' | 'Commercial';
  audience: string;
  readTime: string;
  lastReviewed: string;
  ctaLabel: 'Create Your Rent Receipt' | 'Download a Free Rent Receipt' | 'Generate Multiple Rent Receipts' | 'Try the Rent Calculator';
  ctaTarget: 'rent-receipt' | 'hra-calculator';
  ctaContext: string;
  intro: string[];
  sections: ArticleSection[];
  commonMistakes: string[];
  faqs: ArticleFaq[];
  relatedIds: ActivePage[];
  sources: ArticleSource[];
}
