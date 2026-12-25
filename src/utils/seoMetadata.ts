/**
 * Global SEO Engine & Structured Data (Schema.org) Manager
 * Provides dynamic title, meta descriptions, canonical URLs, Open Graph,
 * Twitter cards, robots directives, and honest Schema.org markup.
 */

import { ActivePage } from '../types';
import { GLOBAL_ARTICLES, getGlobalArticleById } from '../data/globalArticles';

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  ogType: string;
  canonicalPath: string;
  schema: Record<string, unknown>[];
}

const BASE_URL = 'https://www.rentreceipt.online';

type LocalizedSeoEntry = {
  en: { title: string; description: string };
  hi?: { title: string; description: string };
  bn?: { title: string; description: string };
  te?: { title: string; description: string };
  mr?: { title: string; description: string };
  ta?: { title: string; description: string };
};

const GLOBAL_ARTICLE_SEO: Partial<Record<ActivePage, LocalizedSeoEntry>> = GLOBAL_ARTICLES.reduce(
  (acc, article) => {
    acc[article.id] = {
      en: {
        title: article.metaTitle,
        description: article.metaDescription,
      },
    };
    return acc;
  },
  {} as Partial<Record<ActivePage, LocalizedSeoEntry>>
);

const GLOBAL_ARTICLE_CANONICALS: Partial<Record<ActivePage, string>> = GLOBAL_ARTICLES.reduce(
  (acc, article) => {
    acc[article.id] = article.filename;
    return acc;
  },
  {} as Partial<Record<ActivePage, string>>
);

// Localized Page Titles & Descriptions (English default with Hindi & regional mappings)
const LOCALIZED_SEO: Partial<Record<ActivePage, LocalizedSeoEntry>> = {
  home: {
    en: {
      title: 'Free Online Rent Receipt Generator — Create & Download PDF | RentReceipt.online',
      description:
        'Create and download free print-ready rent receipt PDFs in your browser. Supports USD, EUR, GBP, CAD, AUD, and INR with templates, digital signatures, and regional guides.',
    },
    hi: {
      title: 'मुफ्त ऑनलाइन रेंट रसीद जनरेटर — PDF डाउनलोड करें | RentReceipt.online',
      description:
        'अपने ब्राउज़र में मुफ्त प्रिंट-रेडी रेंट रसीद PDF बनाएं और डाउनलोड करें। USD, EUR, GBP, CAD, AUD और INR का समर्थन।',
    },
  },
  in: {
    en: {
      title: 'India Rent Receipt Generator for HRA Claims | Section 10(13A) Guide',
      description:
        'Format monthly rent receipts for India HRA claims under Section 10(13A) with Landlord PAN fields, ₹1 revenue stamp placeholders for cash over ₹5,000, and Form 12BB guidance.',
    },
    hi: {
      title: 'भारत किराया रसीद जनरेटर | HRA धारा 10(13A) गाइड',
      description:
        'धारा 10(13A) के तहत HRA दावे के लिए लैंडलॉर्ड पैन और ₹1 राजस्व टिकट स्थान के साथ मासिक किराया रसीद PDF बनाएं।',
    },
    bn: {
      title: 'ভারত ভাড়া রসিদ জেনারেটর | HRA ধারা 10(13A)',
      description:
        'ধারা 10(13A) এর অধীনে HRA দাবির জন্য ল্যান্ডলর্ড প্যান ও রেভিনিউ স্ট্যাম্প স্পেস সহ ভাড়া রসিদ PDF ডাউনলোড করুন।',
    },
    te: {
      title: 'భారతదేశం అద్దె రసీదు జనరేటర్ | HRA సెక్షన్ 10(13A)',
      description:
        'సెక్షన్ 10(13A) కింద HRA క్లెయిమ్ కోసం ల్యాండ్‌లార్డ్ PAN మరియు రెవెన్యూ స్టాంప్ స్థలంతో అద్దె రసీదులను PDF గా డౌన్‌లోడ్ చేయండి.',
    },
    mr: {
      title: 'भारत भाडे पावती जनरेटर | HRA कलम 10(13A)',
      description:
        'कलम 10(13A) अंतर्गत HRA दाव्यासाठी लँडलॉर्ड पॅन व महसूल तिकीट जागेसह मासिक भाडे पावती PDF तयार करा.',
    },
    ta: {
      title: 'இந்தியா வாடகை ரசீது ஜெனரேட்டர் | HRA பிரிவு 10(13A)',
      description:
        'பிரிவு 10(13A) கீழ் HRA கோருவதற்கு வீட்டு உரிமையாளர் PAN மற்றும் வருவாய் முத்திரை இடத்துடன் PDF வாடகை ரசீது உருவாக்குங்கள்.',
    },
  },
  us: {
    en: {
      title: 'US Rent Receipt Generator & State Receipt Law Guide | RentReceipt.online',
      description:
        'Create printable US rent receipts in USD and review federal IRS recordkeeping guidance (Pub 527) plus state-specific receipt requirements such as NY, CA, WA, MA, and MD.',
    },
  },
  uk: {
    en: {
      title: 'UK Rent Receipt Generator & Nation-by-Nation Guide | England, Wales, Scotland, NI',
      description:
        'Create printable GBP rent receipts for UK tenancies and review separate guidance for England, Wales, Scotland, and Northern Ireland plus HMRC rental record rules.',
    },
  },
  canada: {
    en: {
      title: 'Canada Rent Receipt Generator & Provincial Guide | CRA, ON, BC, AB, QC',
      description:
        'Create printable CAD rent receipts and review federal CRA recordkeeping rules plus provincial guidance for Ontario (OEPTC), British Columbia, Alberta, and Quebec.',
    },
  },
  'rent-receipt': {
    en: {
      title: 'Free Rent Receipt Generator — Multi-Currency PDF Tool | RentReceipt.online',
      description:
        'Create single or multi-month print-ready rent receipt PDFs in USD, EUR, GBP, CAD, AUD, and INR directly in your browser. No login or account required.',
    },
    hi: {
      title: 'मुफ्त रेंट रसीद जनरेटर | मल्टी-करेंसी PDF टूल',
      description:
        'बिना लॉगिन के अपने ब्राउज़र में USD, EUR, GBP, CAD, AUD और INR में सिंगल या 12-महीने की रेंट रसीद PDF बनाएं।',
    },
  },
  tool: {
    en: {
      title: 'Free Rent Receipt Generator — Multi-Currency PDF Tool | RentReceipt.online',
      description:
        'Create single or multi-month print-ready rent receipt PDFs in USD, EUR, GBP, CAD, AUD, and INR directly in your browser. No login or account required.',
    },
  },
  'salary-slip': {
    en: {
      title: 'Free Online Salary Slip & Payslip Generator (PDF) | RentReceipt.online',
      description:
        'Format monthly employee payslips with customizable earnings, deductions, PF, ESI, professional tax, and net pay calculations directly in your browser.',
    },
    hi: {
      title: 'मुफ्त ऑनलाइन सैलरी स्लिप जनरेटर | वेतन पर्ची PDF',
      description:
        'पीएफ, ईएसआई, टीडीएस और पेशेवर कर कटौती के साथ मासिक वेतन पर्ची PDF अपने ब्राउज़र में तैयार करें।',
    },
  },
  affidavit: {
    en: {
      title: 'Rent Affidavit & Self-Declaration Formatter (PDF) | RentReceipt.online',
      description:
        'Format draft rent self-declarations, no-rent-agreement templates, and residential address declarations for review and printing. Not legal advice.',
    },
    hi: {
      title: 'किराया स्व-घोषणा पत्र एवं शपथ पत्र प्रारूप | PDF',
      description:
        'बिना किराया समझौते के पता सत्यापन और स्व-घोषणा के लिए प्रारूप तैयार करें और PDF डाउनलोड करें।',
    },
  },
  guide: {
    en: {
      title: 'India HRA Tax Exemption Guide (Section 10(13A) & Rule 2A) | RentReceipt.online',
      description:
        'Detailed reference guide covering India House Rent Allowance (HRA) Rule 2A formulas, Landlord PAN rules (₹1 Lakh/year), cash stamp rules, and Form 12BB submission.',
    },
    hi: {
      title: 'भारत HRA टैक्स छूट गाइड — धारा 10(13A) नियम | RentReceipt.online',
      description:
        'मकान किराया भत्ता (HRA) गणना, ₹1 लाख से अधिक वार्षिक किराये पर मकान मालिक पैन नियम और नकद किराये पर ₹1 राजस्व टिकट के नियम।',
    },
  },
  'hra-calculator': {
    en: {
      title: 'India HRA Exemption Calculator (Section 10(13A) & Rule 2A) | RentReceipt.online',
      description:
        'Calculate House Rent Allowance (HRA) exemption under Rule 2A three-condition limits and compare illustrative Old vs New tax regime outcomes for India.',
    },
    hi: {
      title: 'HRA कैलकुलेटर — धारा 10(13A) छूट की गणना | RentReceipt.online',
      description:
        'नियम 2A के तहत HRA टैक्स छूट की गणना करें और पुरानी बनाम नई कर व्यवस्था के अनुमान की तुलना करें।',
    },
  },
  'form-12bb': {
    en: {
      title: 'Form 12BB Guide: HRA Proof Submission Checklist for India | RentReceipt.online',
      description:
        'Step-by-step guide to Form 12BB employee tax declarations in India, required documents for HRA claims, landlord PAN rules, and payroll deadlines.',
    },
  },
  'landlord-pan': {
    en: {
      title: 'Landlord PAN Rules & Tenant Rights Reference (India) | RentReceipt.online',
      description:
        'Reference handbook on landlord PAN requirements when annual rent exceeds ₹1 Lakh, Form 60 declarations, and Section 194-IB TDS rules on rent above ₹50,000/month.',
    },
  },
  resources: {
    en: {
      title: 'Rent Documentation & Regional Compliance Guides | RentReceipt.online',
      description:
        'Browse global rent receipt guides, country-specific references (US, UK, Canada, India), calculators, templates, and documentation checklists.',
    },
  },
  blog: {
    en: {
      title: 'Rent Receipt Guides, Templates & Documentation Blog | RentReceipt.online',
      description:
        'Practical guides on writing rent receipts, printable templates, cash payments, security deposits, partial payments, roommate receipts, landlord records, and India HRA rules.',
    },
  },
  'blog-rent-to-parents': {
    en: {
      title: 'Paying Rent to Parents in India: HRA Rules & Record Checklist | RentReceipt.online',
      description:
        'Learn how paying rent to parents works for India HRA claims under Section 10(13A), including ITAT precedent context, banking trail requirements, and ITR reporting.',
    },
  },
  'blog-fake-rent-receipts': {
    en: {
      title: 'Income Tax Notices for Unverified Rent Receipts (India): AIS & § 270A | RentReceipt.online',
      description:
        'How AIS cross-checks compare Form 16 HRA claims with landlord filings in India, Section 270A misreporting penalty rules, and documentation checks.',
    },
  },
  'blog-section-80gg': {
    en: {
      title: 'Section 80GG Rent Deduction Guide (India Non-HRA) | RentReceipt.online',
      description:
        'How self-employed and non-HRA salaried taxpayers in India evaluate rent deductions under Section 80GG and submit Form 10BA.',
    },
  },
  'blog-rent-agreement-vs-receipt': {
    en: {
      title: 'Rent Agreement vs Rent Receipt (India): Differences & Stamp Rules | RentReceipt.online',
      description:
        'Understand the difference between rental agreements and monthly rent receipts in India, state stamp duty context, and ₹1 revenue stamp rules.',
    },
  },
  ...(GLOBAL_ARTICLE_SEO as Record<string, LocalizedSeoEntry>),
  verify: {
    en: {
      title: 'Receipt QR Verification Preview | RentReceipt.online',
      description:
        'Client-side preview screen for inspecting fields encoded inside QR codes printed on receipts created with RentReceipt.online.',
    },
  },
  faq: {
    en: {
      title: 'Rent Receipt Generator FAQ — Formats, PDF, Tax & Privacy | RentReceipt.online',
      description:
        'Answers to common questions about creating rent receipts, supported currencies (USD, EUR, GBP, CAD, AUD, INR), privacy behavior, digital signatures, and regional rules.',
    },
  },
  about: {
    en: {
      title: 'About RentReceipt.online | Free Browser-Based Document Tools',
      description:
        'Learn about RentReceipt.online, an independent browser-based utility for formatting rent receipts, payslips, and tenancy documentation without accounts.',
    },
  },
  privacy: {
    en: {
      title: 'Privacy Policy | How RentReceipt.online Handles Data',
      description:
        'Transparent explanation of how RentReceipt.online processes receipt inputs locally in your browser and which optional third-party resources (fonts, translation widget) may load.',
    },
  },
  terms: {
    en: {
      title: 'Terms and Conditions | RentReceipt.online',
      description:
        'Terms of use for RentReceipt.online document formatting tools, disclaimers, user responsibilities, and limitation of liability.',
    },
  },
  contact: {
    en: {
      title: 'Contact RentReceipt.online | Support & Feedback',
      description:
        'Contact the RentReceipt.online team with bug reports, correction requests, or suggestions for our free rent receipt generator and guides.',
    },
  },
};

const PAGE_CANONICAL_MAP: Partial<Record<ActivePage, string>> = {
  home: '',
  in: 'rent-receipt-generator.html',
  us: 'us-rent-receipt.html',
  uk: 'uk-rent-receipt.html',
  canada: 'canada-rent-receipt.html',
  'rent-receipt': 'rent-receipt-generator.html',
  tool: 'rent-receipt-generator.html',
  'salary-slip': 'salary-slip-generator.html',
  affidavit: 'affidavit-generator.html',
  'hra-calculator': 'hra-calculator.html',
  'form-12bb': 'form-12bb-guide.html',
  'landlord-pan': 'landlord-pan-handbook.html',
  resources: 'hra-guide.html',
  blog: 'blog.html',
  'blog-rent-to-parents': 'blog-rent-to-parents.html',
  'blog-fake-rent-receipts': 'blog-fake-rent-receipts.html',
  'blog-section-80gg': 'blog-section-80gg.html',
  'blog-rent-agreement-vs-receipt': 'blog-rent-agreement-vs-receipt.html',
  ...GLOBAL_ARTICLE_CANONICALS,
  about: 'about.html',
  privacy: 'privacy.html',
  terms: 'terms.html',
  contact: 'contact.html',
  guide: 'hra-guide.html',
  verify: 'rent-receipt-generator.html',
  faq: 'faq.html',
};

function getCanonicalUrl(page: ActivePage): string {
  const subpath = PAGE_CANONICAL_MAP[page] !== undefined ? PAGE_CANONICAL_MAP[page] : '';
  return subpath ? `${BASE_URL}/${subpath}` : `${BASE_URL}/`;
}

function getOgLocale(page: ActivePage, langKey: string): string {
  if (langKey === 'hi') return 'hi_IN';
  if (langKey === 'bn') return 'bn_IN';
  if (langKey === 'te') return 'te_IN';
  if (langKey === 'mr') return 'mr_IN';
  if (langKey === 'ta') return 'ta_IN';
  if (page === 'uk') return 'en_GB';
  if (page === 'canada') return 'en_CA';
  if (
    page === 'in' ||
    page === 'hra-calculator' ||
    page === 'form-12bb' ||
    page === 'landlord-pan' ||
    page === 'guide' ||
    page === 'blog-rent-to-parents' ||
    page === 'blog-fake-rent-receipts' ||
    page === 'blog-section-80gg' ||
    page === 'blog-rent-agreement-vs-receipt'
  ) {
    return 'en_IN';
  }
  return 'en_US';
}

function buildBreadcrumb(items: { name: string; url: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generates honest, verified Schema.org JSON-LD definitions based on the active page.
 * Does NOT include fabricated ratings, fake review counts, or invented authors.
 */
export const getPageSchemas = (page: ActivePage): Record<string, unknown>[] => {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'RentReceipt.online',
    url: `${BASE_URL}/`,
    logo: `${BASE_URL}/favicon.svg`,
    image: `${BASE_URL}/og-image.png`,
    description:
      'Free browser-based document formatting utilities and rent receipt guides for tenants and landlords worldwide.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'support@rentreceipt.online',
      url: `${BASE_URL}/contact.html`,
      availableLanguage: ['en'],
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: 'RentReceipt.online',
    alternateName: ['Free Online Rent Receipt Generator', 'RentReceipt'],
    url: `${BASE_URL}/`,
    inLanguage: ['en', 'en-US', 'en-GB', 'en-CA', 'en-IN'],
    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
  };

  const rentReceiptAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${BASE_URL}/#rent-receipt-generator`,
    name: 'Free Online Rent Receipt Generator',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    browserRequirements:
      'Requires JavaScript. Receipt inputs are processed locally in your web browser without uploading form fields to a server database.',
    url: `${BASE_URL}/`,
    description:
      'Create and download print-ready rent receipt PDFs directly in your browser. Supports USD, EUR, GBP, CAD, AUD, and INR with single or multi-month batches and optional signatures.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Single-month and multi-month rent receipt PDF export',
      'Multi-currency support: USD ($), EUR (€), GBP (£), CAD ($), AUD ($), and INR (₹)',
      'Automatic number-to-words formatting',
      'Typed, drawn, or uploaded signature options',
      'Optional tax ID field and receipt numbering',
      'Optional India revenue stamp placeholder for cash payments',
      'In-browser processing without account signup',
    ],
  };

  const salarySlipAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${BASE_URL}/#salary-slip-tool`,
    name: 'Online Salary Slip & Payslip Generator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    url: `${BASE_URL}/salary-slip-generator.html`,
    description:
      'Browser-based utility to format monthly employee payslips with customizable earnings, deductions, PF, ESI, professional tax, and net pay summaries.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const affidavitAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${BASE_URL}/#affidavit-tool`,
    name: 'Rent Self-Declaration & Tenancy Affidavit Formatter',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    url: `${BASE_URL}/affidavit-generator.html`,
    description:
      'Format draft tenancy self-declarations and residential address declarations for review and printing.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const globalArticle = getGlobalArticleById(page);
  if (globalArticle) {
    const articleUrl = `${BASE_URL}/${globalArticle.filename}`;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: globalArticle.title,
        description: globalArticle.metaDescription,
        dateModified: globalArticle.lastReviewed,
        author: {
          '@type': 'Organization',
          name: 'RentReceipt.online Editorial Team',
        },
        publisher: organizationSchema,
        mainEntityOfPage: articleUrl,
        image: `${BASE_URL}/og-image.png`,
      },
      buildBreadcrumb([
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Blog & Guides', url: `${BASE_URL}/blog.html` },
        { name: globalArticle.title, url: articleUrl },
      ]),
      organizationSchema,
    ];
  }

  if (page === 'home') {
    return [websiteSchema, organizationSchema, rentReceiptAppSchema];
  }
  if (page === 'rent-receipt' || page === 'tool' || page === 'in') {
    return [
      rentReceiptAppSchema,
      buildBreadcrumb([
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Rent Receipt Generator', url: `${BASE_URL}/rent-receipt-generator.html` },
      ]),
      organizationSchema,
    ];
  }
  if (page === 'us' || page === 'uk' || page === 'canada') {
    const canonicalUrl = getCanonicalUrl(page);
    const meta = LOCALIZED_SEO[page].en;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: meta.title,
        description: meta.description,
        author: {
          '@type': 'Organization',
          name: 'RentReceipt.online Editorial Team',
        },
        publisher: organizationSchema,
        mainEntityOfPage: canonicalUrl,
      },
      buildBreadcrumb([
        { name: 'Home', url: `${BASE_URL}/` },
        { name: page.toUpperCase() + ' Guide', url: canonicalUrl },
      ]),
      organizationSchema,
    ];
  }
  if (page === 'salary-slip') {
    return [
      salarySlipAppSchema,
      buildBreadcrumb([
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Salary Slip Generator', url: `${BASE_URL}/salary-slip-generator.html` },
      ]),
      organizationSchema,
    ];
  }
  if (page === 'affidavit') {
    return [
      affidavitAppSchema,
      buildBreadcrumb([
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Affidavit Formatter', url: `${BASE_URL}/affidavit-generator.html` },
      ]),
      organizationSchema,
    ];
  }
  if (page === 'hra-calculator') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        '@id': `${BASE_URL}/#hra-calculator`,
        name: 'India House Rent Allowance (HRA) Exemption Calculator',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        url: `${BASE_URL}/hra-calculator.html`,
        description:
          'Online calculator implementing India Section 10(13A) and Rule 2A three-condition limits for educational estimation.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      buildBreadcrumb([
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'HRA Calculator', url: `${BASE_URL}/hra-calculator.html` },
      ]),
      organizationSchema,
    ];
  }
  if (
    page === 'form-12bb' ||
    page === 'landlord-pan' ||
    page === 'guide' ||
    page === 'blog-rent-to-parents' ||
    page === 'blog-fake-rent-receipts' ||
    page === 'blog-section-80gg' ||
    page === 'blog-rent-agreement-vs-receipt'
  ) {
    const canonicalUrl = getCanonicalUrl(page);
    const meta = LOCALIZED_SEO[page]?.en || LOCALIZED_SEO.home.en;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: meta.title,
        description: meta.description,
        author: {
          '@type': 'Organization',
          name: 'RentReceipt.online Editorial Team',
        },
        publisher: organizationSchema,
        mainEntityOfPage: canonicalUrl,
        image: `${BASE_URL}/og-image.png`,
      },
      buildBreadcrumb([
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Blog & Guides', url: `${BASE_URL}/blog.html` },
        { name: meta.title, url: canonicalUrl },
      ]),
      organizationSchema,
    ];
  }

  return [websiteSchema, organizationSchema];
};

/**
 * Updates DOM head elements (Title, Meta Description, Robots, Canonical, OG, Twitter, Schemas)
 * in real-time based on active view and selected language.
 */
export const updateDocumentSeo = (page: ActivePage, language: string = 'en') => {
  if (typeof document === 'undefined') return;

  const pageKey = page === 'tool' ? 'rent-receipt' : page;
  const langKey = (language in (LOCALIZED_SEO[pageKey] || {})
    ? language
    : 'en') as 'en' | 'hi' | 'bn' | 'te' | 'mr' | 'ta';

  const localized =
    LOCALIZED_SEO[pageKey]?.[langKey] ||
    LOCALIZED_SEO[pageKey]?.en ||
    LOCALIZED_SEO.home.en;

  const canonicalUrl = getCanonicalUrl(pageKey);

  // 1. Title
  document.title = localized.title;

  // 2. Meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', localized.description);

  // 3. Robots directive — keep QR verification preview out of search index
  let metaRobots = document.querySelector('meta[name="robots"]');
  if (!metaRobots) {
    metaRobots = document.createElement('meta');
    metaRobots.setAttribute('name', 'robots');
    document.head.appendChild(metaRobots);
  }
  metaRobots.setAttribute(
    'content',
    pageKey === 'verify'
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );

  // 4. Canonical Tag
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // 5. Open Graph Tags
  const setOgMeta = (property: string, content: string) => {
    let el = document.querySelector(`meta[property="${property}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('property', property);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setOgMeta('og:title', localized.title);
  setOgMeta('og:description', localized.description);
  setOgMeta('og:url', canonicalUrl);
  setOgMeta('og:site_name', 'RentReceipt.online');
  setOgMeta(
    'og:type',
    pageKey === 'home' || pageKey === 'rent-receipt' || pageKey === 'salary-slip' || pageKey === 'affidavit' || pageKey === 'hra-calculator'
      ? 'website'
      : 'article'
  );
  setOgMeta('og:image', `${BASE_URL}/og-image.png`);
  setOgMeta('og:image:width', '1200');
  setOgMeta('og:image:height', '630');
  setOgMeta('og:image:alt', localized.title);
  setOgMeta('og:locale', getOgLocale(pageKey, langKey));

  // 6. Twitter Card Tags
  const setTwitterMeta = (name: string, content: string) => {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setTwitterMeta('twitter:card', 'summary_large_image');
  setTwitterMeta('twitter:title', localized.title);
  setTwitterMeta('twitter:description', localized.description);
  setTwitterMeta('twitter:image', `${BASE_URL}/og-image.png`);
  setTwitterMeta('twitter:image:alt', localized.title);

  // 7. Structured Data (Schema.org) JSON-LD Injection
  const schemas = getPageSchemas(pageKey);
  let scriptTag = document.getElementById('dynamic-page-schema') as HTMLScriptElement | null;
  if (!scriptTag) {
    scriptTag = document.createElement('script');
    scriptTag.id = 'dynamic-page-schema';
    scriptTag.type = 'application/ld+json';
    document.head.appendChild(scriptTag);
  }
  scriptTag.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': schemas,
  });
};
