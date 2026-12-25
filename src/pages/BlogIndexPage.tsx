import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  ArrowRight,
  Search,
  Globe,
  FileText,
  CreditCard,
  AlertTriangle,
  Coins,
  Scale,
  Calculator,
  ShieldCheck,
} from 'lucide-react';
import { ActivePage } from '../types';
import { GLOBAL_ARTICLES, GlobalArticleCategory } from '../data/globalArticles';
import { recordUsageEvent } from '../utils/analytics';

interface BlogIndexPageProps {
  setActivePage: (page: ActivePage) => void;
}

interface UnifiedBlogPost {
  id: ActivePage;
  href: string;
  title: string;
  excerpt: string;
  category: GlobalArticleCategory | 'India Tax & HRA';
  readTime: string;
  updatedDate: string;
  badgeColor: string;
  regionLabel: string;
  ctaLabel: string;
  ctaTarget: ActivePage;
  ctaHref: string;
}

const INDIA_POSTS: UnifiedBlogPost[] = [
  {
    id: 'blog-rent-to-parents',
    href: '/blog-rent-to-parents.html',
    title: 'Paying Rent to Parents in India: HRA Rules, ITAT Context & Record Checklist',
    excerpt:
      'How salaried employees in India document rent paid to parents for Section 10(13A) HRA claims, including banking trail expectations and ITR reporting.',
    category: 'India Tax & HRA',
    readTime: '7 min read',
    updatedDate: 'FY 2026-27',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    regionLabel: 'India',
    ctaLabel: 'Open Receipt Generator',
    ctaTarget: 'rent-receipt',
    ctaHref: '/#rent-receipt',
  },
  {
    id: 'blog-fake-rent-receipts',
    href: '/blog-fake-rent-receipts.html',
    title: 'Income Tax Notice for Unverified Rent Receipts (India): AIS & Section 270A',
    excerpt:
      'How AIS cross-checks compare HRA claims in Form 16 with landlord filings, red flags that trigger scrutiny, and penalty provisions for misreporting.',
    category: 'India Tax & HRA',
    readTime: '8 min read',
    updatedDate: 'FY 2026-27',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    regionLabel: 'India',
    ctaLabel: 'Review Form 12BB Guide',
    ctaTarget: 'form-12bb',
    ctaHref: '/form-12bb-guide.html',
  },
  {
    id: 'blog-section-80gg',
    href: '/blog-section-80gg.html',
    title: 'Section 80GG Rent Deduction Guide: Non-HRA Salaried & Self-Employed (India)',
    excerpt:
      'Guide to evaluating rent deductions under Section 80GG for freelancers and salaried workers without an HRA component, including Form 10BA.',
    category: 'India Tax & HRA',
    readTime: '6 min read',
    updatedDate: 'FY 2026-27',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    regionLabel: 'India',
    ctaLabel: 'Open HRA Calculator',
    ctaTarget: 'hra-calculator',
    ctaHref: '/hra-calculator.html',
  },
  {
    id: 'blog-rent-agreement-vs-receipt',
    href: '/blog-rent-agreement-vs-receipt.html',
    title: 'Rent Agreement vs. Rent Receipt (India): Key Differences & Stamp Rules',
    excerpt:
      'How tenancy agreements differ from monthly rent receipts in India, plus state stamp duty context and ₹1 revenue stamp rules for cash payments.',
    category: 'India Tax & HRA',
    readTime: '7 min read',
    updatedDate: 'FY 2026-27',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    regionLabel: 'India',
    ctaLabel: 'Open Receipt Generator',
    ctaTarget: 'rent-receipt',
    ctaHref: '/#rent-receipt',
  },
];

const CATEGORY_BADGE_MAP: Record<GlobalArticleCategory, string> = {
  'Templates & Guides': 'bg-blue-50 text-blue-700 border-blue-200',
  'Payments & Records': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Landlords: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Tenants: 'bg-purple-50 text-purple-700 border-purple-200',
};

const GLOBAL_POSTS: UnifiedBlogPost[] = GLOBAL_ARTICLES.map((art) => ({
  id: art.id,
  href: `/${art.filename}`,
  title: art.title,
  excerpt: art.excerpt,
  category: art.category,
  readTime: art.readTime,
  updatedDate: art.lastReviewed,
  badgeColor: CATEGORY_BADGE_MAP[art.category],
  regionLabel: 'Global',
  ctaLabel: art.ctaLabel,
  ctaTarget: art.ctaTarget,
  ctaHref: art.ctaTarget === 'hra-calculator' ? '/hra-calculator.html' : '/#rent-receipt',
}));

const ALL_POSTS: UnifiedBlogPost[] = [...GLOBAL_POSTS, ...INDIA_POSTS];

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({ setActivePage }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Templates & Guides',
    'Payments & Records',
    'Landlords',
    'Tenants',
    'India Tax & HRA',
  ];

  const handleNav = (e: React.MouseEvent, page: ActivePage) => {
    e.preventDefault();
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredPosts = ALL_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const globalFiltered = filteredPosts.filter((p) => p.regionLabel === 'Global');
  const indiaFiltered = filteredPosts.filter((p) => p.regionLabel === 'India');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-500">
        <a href="/" onClick={(e) => handleNav(e, 'home')} className="hover:text-blue-600 transition-colors">
          Home
        </a>
        <span>/</span>
        <span className="text-slate-900 font-semibold">Rent Receipt Guides &amp; Blog</span>
      </nav>

      {/* Hero Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs mb-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 mb-4">
            <Globe className="w-3.5 h-3.5" />
            <span>Global Documentation Library &bull; {ALL_POSTS.length} Practical Guides</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Rent Receipt Guides, Templates &amp; Record-Keeping Hub
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">
            Practical, plain-language guides for landlords and tenants covering how to write rent receipts, handle cash and partial payments, document security deposits, keep organized records, and understand regional rules.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="/#rent-receipt"
              onClick={(e) => {
                recordUsageEvent('cta_clicked', { source: 'blog_index_hero' });
                handleNav(e, 'rent-receipt');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors"
            >
              <span>Create Your Rent Receipt</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/us-rent-receipt.html"
              onClick={(e) => handleNav(e, 'us')}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors"
            >
              US Guide
            </a>
            <a
              href="/uk-rent-receipt.html"
              onClick={(e) => handleNav(e, 'uk')}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors"
            >
              UK Guide
            </a>
            <a
              href="/canada-rent-receipt.html"
              onClick={(e) => handleNav(e, 'canada')}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors"
            >
              Canada Guide
            </a>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides (e.g., cash, deposit)..."
            aria-label="Search guides"
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Empty state */}
      {filteredPosts.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center mb-12">
          <p className="text-sm font-semibold text-slate-700">No guides match &ldquo;{searchQuery}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-3 text-xs font-bold text-blue-600 hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Global Guides Section */}
      {globalFiltered.length > 0 && (
        <section className="mb-12" aria-label="Global Rent Receipt Guides">
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>Global Rent Receipt &amp; Documentation Guides ({globalFiltered.length})</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Applicable across major English-speaking rental markets with jurisdiction callouts where rules differ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {globalFiltered.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${post.badgeColor}`}>
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-2">
                    <a
                      href={post.href}
                      onClick={(e) => handleNav(e, post.id)}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {post.title}
                    </a>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <a
                    href={post.href}
                    onClick={(e) => handleNav(e, post.id)}
                    className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-800"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[11px] text-slate-400">Reviewed {post.updatedDate}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Regional India HRA Section */}
      {indiaFiltered.length > 0 && (
        <section className="mb-12" aria-label="India Tax & HRA Articles">
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-600" />
              <span>Regional Guides: India Tax &amp; HRA ({indiaFiltered.length})</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Focused specifically on Indian Income Tax Act rules (Section 10(13A), Section 80GG, Form 12BB, and Landlord PAN).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {indiaFiltered.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-amber-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${post.badgeColor}`}>
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-2">
                    <a
                      href={post.href}
                      onClick={(e) => handleNav(e, post.id)}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {post.title}
                    </a>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <a
                    href={post.href}
                    onClick={(e) => handleNav(e, post.id)}
                    className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-800"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={post.ctaHref}
                    onClick={(e) => {
                      recordUsageEvent('cta_clicked', { source: `blog_card:${post.id}` });
                      handleNav(e, post.ctaTarget);
                    }}
                    className="text-slate-600 hover:text-blue-700 font-semibold"
                  >
                    {post.ctaLabel} &rarr;
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Regional Calculators & Handbooks */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
          Tools &amp; Regional Reference Handbooks
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <a
            href="/hra-calculator.html"
            onClick={(e) => handleNav(e, 'hra-calculator')}
            className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors block"
          >
            <Calculator className="w-5 h-5 text-emerald-600 mb-2" />
            <p className="text-xs font-bold text-slate-900">India HRA Calculator</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Rule 2A formula estimator</p>
          </a>
          <a
            href="/form-12bb-guide.html"
            onClick={(e) => handleNav(e, 'form-12bb')}
            className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors block"
          >
            <FileText className="w-5 h-5 text-blue-600 mb-2" />
            <p className="text-xs font-bold text-slate-900">Form 12BB Guide</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Employer proof checklist</p>
          </a>
          <a
            href="/landlord-pan-handbook.html"
            onClick={(e) => handleNav(e, 'landlord-pan')}
            className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors block"
          >
            <ShieldCheck className="w-5 h-5 text-indigo-600 mb-2" />
            <p className="text-xs font-bold text-slate-900">Landlord PAN Handbook</p>
            <p className="text-[11px] text-slate-500 mt-0.5">₹1 Lakh rule &amp; Form 60</p>
          </a>
          <a
            href="/affidavit-generator.html"
            onClick={(e) => handleNav(e, 'affidavit')}
            className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors block"
          >
            <CreditCard className="w-5 h-5 text-amber-600 mb-2" />
            <p className="text-xs font-bold text-slate-900">Affidavit Formatter</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Tenancy declaration drafts</p>
          </a>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
          <span>All guides are educational references only. Verify current rules with your local housing authority, tax agency, or qualified advisor.</span>
        </div>
      </section>
    </div>
  );
};

// Keep unused icon refs avoided cleanly
void Coins;
