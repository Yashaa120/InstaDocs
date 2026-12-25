import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  AlertTriangle,
  HelpCircle,
  Info,
  Lightbulb,
  FileText,
} from 'lucide-react';
import { ActivePage } from '../types';
import { GlobalArticle, getGlobalArticleById } from '../data/globalArticles';
import { recordUsageEvent } from '../utils/analytics';

interface GlobalArticlePageProps {
  article: GlobalArticle;
  setActivePage: (page: ActivePage) => void;
}

const INDIA_ARTICLE_META: Partial<Record<ActivePage, { title: string; href: string; category: string }>> = {
  'blog-rent-to-parents': {
    title: 'Paying Rent to Parents in India: HRA Rules & Record Checklist',
    href: '/blog-rent-to-parents.html',
    category: 'India Tax & HRA',
  },
  'blog-fake-rent-receipts': {
    title: 'Income Tax Notices for Unverified Rent Receipts (India): AIS & § 270A',
    href: '/blog-fake-rent-receipts.html',
    category: 'India Tax & HRA',
  },
  'blog-section-80gg': {
    title: 'Section 80GG Rent Deduction Guide (India Non-HRA)',
    href: '/blog-section-80gg.html',
    category: 'India Tax & HRA',
  },
  'blog-rent-agreement-vs-receipt': {
    title: 'Rent Agreement vs. Rent Receipt (India): Differences & Stamp Rules',
    href: '/blog-rent-agreement-vs-receipt.html',
    category: 'India Tax & HRA',
  },
  'hra-calculator': {
    title: 'India HRA Exemption Calculator (Rule 2A)',
    href: '/hra-calculator.html',
    category: 'India Tax & HRA',
  },
  'form-12bb': {
    title: 'Form 12BB HRA Proof Guide (India)',
    href: '/form-12bb-guide.html',
    category: 'India Tax & HRA',
  },
  'landlord-pan': {
    title: 'Landlord PAN Rules & Tenant Rights (India)',
    href: '/landlord-pan-handbook.html',
    category: 'India Tax & HRA',
  },
};

export const GlobalArticlePage: React.FC<GlobalArticlePageProps> = ({ article, setActivePage }) => {
  const handleInternalNav = (e: React.MouseEvent, page: ActivePage) => {
    e.preventDefault();
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    recordUsageEvent('cta_clicked', { source: `article:${article.id}` });
    setActivePage(article.ctaTarget);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ctaHref = article.ctaTarget === 'hra-calculator' ? '/hra-calculator.html' : '/#rent-receipt';

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
        <a href="/" onClick={(e) => handleInternalNav(e, 'home')} className="hover:text-blue-600 transition-colors">
          Home
        </a>
        <span>/</span>
        <a href="/blog.html" onClick={(e) => handleInternalNav(e, 'blog')} className="hover:text-blue-600 transition-colors">
          Guides &amp; Blog
        </a>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{article.category}</span>
      </nav>

      {/* Back Link */}
      <div className="mb-4">
        <a
          href="/blog.html"
          onClick={(e) => handleInternalNav(e, 'blog')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Guides</span>
        </a>
      </div>

      {/* Article Header */}
      <header className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{article.category}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            <span>{article.readTime}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>Reviewed {article.lastReviewed}</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
          {article.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
          {article.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 text-xs text-slate-500">
          <span>
            By <strong className="text-slate-800">RentReceipt.online Editorial Team</strong> &bull; General information only, not legal or tax advice.
          </span>
          <span className="text-slate-400">Audience: {article.audience}</span>
        </div>
      </header>

      {/* Opening Intro Paragraphs */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8">
        <section className="space-y-4">
          {article.intro.map((para, idx) => (
            <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {para}
            </p>
          ))}
        </section>

        {/* Table of Contents */}
        <nav
          aria-label="Table of Contents"
          className="bg-slate-50 border border-slate-200 rounded-2xl p-5"
        >
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
            In This Guide
          </h2>
          <ol className="space-y-1.5 text-sm text-blue-700 list-decimal list-inside">
            {article.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="hover:underline font-medium"
                >
                  {section.heading}
                </a>
              </li>
            ))}
            <li>
              <a href="#common-mistakes" className="hover:underline font-medium">
                Common Mistakes to Avoid
              </a>
            </li>
            <li>
              <a href="#faqs" className="hover:underline font-medium">
                Frequently Asked Questions
              </a>
            </li>
          </ol>
        </nav>

        {/* Main Content Sections */}
        {article.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4 pt-2 border-t border-slate-100">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {section.heading}
            </h2>

            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {para}
              </p>
            ))}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2 text-sm sm:text-base text-slate-700 pl-1">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.steps && section.steps.length > 0 && (
              <ol className="space-y-2.5 text-sm sm:text-base text-slate-700">
                {section.steps.map((step, sIdx) => (
                  <li key={sIdx} className="flex items-start gap-3 bg-slate-50 rounded-xl p-3.5 border border-slate-200/80">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {sIdx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            )}

            {section.table && (
              <div className="overflow-x-auto rounded-xl border border-slate-200 my-4">
                <table className="min-w-full divide-y divide-slate-200 text-xs sm:text-sm text-left">
                  <thead className="bg-slate-50 text-slate-800 font-bold">
                    <tr>
                      {section.table.headers.map((header, hIdx) => (
                        <th key={hIdx} className="px-4 py-3 whitespace-nowrap">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/60">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 align-top leading-relaxed">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.sampleReceipt && (
              <div className="rounded-2xl border-2 border-slate-300 bg-slate-50/70 p-5 sm:p-6 my-4">
                <div className="flex items-center justify-between border-b border-slate-300 pb-3 mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span>{section.sampleReceipt.title}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">Illustrative Example</span>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm">
                  {section.sampleReceipt.lines.map((line, lIdx) => (
                    <div key={lIdx} className="border-b border-dashed border-slate-200 pb-2">
                      <dt className="text-slate-500 font-medium">{line.label}</dt>
                      <dd className="text-slate-900 font-semibold mt-0.5">{line.value}</dd>
                    </div>
                  ))}
                </dl>
                {section.sampleReceipt.note && (
                  <p className="text-xs text-slate-500 italic mt-4 pt-2 border-t border-slate-200">
                    {section.sampleReceipt.note}
                  </p>
                )}
              </div>
            )}

            {section.callout && (
              <div
                className={`rounded-2xl p-4 sm:p-5 border flex items-start gap-3 ${
                  section.callout.tone === 'warning'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : section.callout.tone === 'tip'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-blue-50 border-blue-200 text-blue-950'
                }`}
              >
                {section.callout.tone === 'warning' ? (
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                ) : section.callout.tone === 'tip' ? (
                  <Lightbulb className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
                  <p className="font-bold">{section.callout.title}</p>
                  <p>{section.callout.body}</p>
                </div>
              </div>
            )}
          </section>
        ))}

        {/* Common Mistakes */}
        <section id="common-mistakes" className="scroll-mt-24 pt-6 border-t border-slate-200 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>Common Mistakes to Avoid</span>
          </h2>
          <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
            {article.commonMistakes.map((mistake, mIdx) => (
              <li key={mIdx} className="leading-relaxed">
                {mistake}
              </li>
            ))}
          </ul>
        </section>

        {/* Contextual CTA */}
        <section className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <h2 className="text-lg sm:text-xl font-bold">Ready to format your rent receipt?</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {article.ctaContext}
            </p>
          </div>
          <a
            href={ctaHref}
            onClick={handleCtaClick}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold shrink-0 transition-colors"
          >
            <span>{article.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </section>

        {/* FAQs */}
        <section id="faqs" className="scroll-mt-24 pt-6 border-t border-slate-200 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="space-y-3">
            {article.faqs.map((faq, fIdx) => (
              <div key={fIdx} className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Official Sources */}
        {article.sources.length > 0 && (
          <section className="pt-6 border-t border-slate-200 space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Official Reference Sources
            </h2>
            <p className="text-xs text-slate-500">
              Laws and agency guidance change over time. Confirm current requirements using the official sources below or a qualified advisor in your jurisdiction.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {article.sources.map((src, sIdx) => (
                <li key={sIdx} className="flex flex-wrap items-center gap-2">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 font-medium hover:underline"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  {src.jurisdiction && (
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-semibold">
                      {src.jurisdiction}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Related Guides */}
      {article.relatedIds.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
            Related Rent Documentation Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {article.relatedIds.map((relId) => {
              const relArticle = getGlobalArticleById(relId);
              if (relArticle) {
                return (
                  <a
                    key={relId}
                    href={`/${relArticle.filename}`}
                    onClick={(e) => handleInternalNav(e, relId)}
                    className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-blue-700">{relArticle.category}</span>
                      <h3 className="text-sm font-bold text-slate-900 mt-1 leading-snug">{relArticle.title}</h3>
                    </div>
                    <span className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1">
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                );
              }
              const indiaMeta = INDIA_ARTICLE_META[relId];
              if (indiaMeta) {
                return (
                  <a
                    key={relId}
                    href={indiaMeta.href}
                    onClick={(e) => handleInternalNav(e, relId)}
                    className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-amber-700">{indiaMeta.category}</span>
                      <h3 className="text-sm font-bold text-slate-900 mt-1 leading-snug">{indiaMeta.title}</h3>
                    </div>
                    <span className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1">
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                );
              }
              return null;
            })}
          </div>
        </section>
      )}
    </article>
  );
};
