import { GlobalArticle } from './globalArticleTypes';

export const GLOBAL_ARTICLES_PART_2: GlobalArticle[] = [
  {
    id: 'blog-digital-vs-paper-rent-receipts',
    filename: 'digital-vs-paper-rent-receipts.html',
    title: 'Digital Rent Receipts vs Paper Receipts',
    metaTitle: 'Digital Rent Receipts vs Paper Receipts: Pros, Cons & Best Practices',
    metaDescription:
      'Compare PDF/digital rent receipts against traditional paper receipt books — storage, searchability, verification, cash rules, and backup best practices.',
    excerpt:
      'Decide when a digital PDF rent receipt works best, when paper copies remain necessary, and how to build a reliable dual-backup archive.',
    category: 'Payments & Records',
    primaryKeyword: 'digital rent receipts vs paper receipts',
    secondaryKeywords: ['electronic rent receipt', 'paper rent receipt book', 'online rent receipt pdf'],
    searchIntent: 'Informational',
    audience: 'Landlords, remote property managers, and tenants',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Download a Free Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Create a sharp digital PDF you can email instantly or print cleanly whenever a physical signature is preferred.',
    intro: [
      'Both digital PDF rent receipts and handwritten paper receipts record the same essential transaction—yet they behave very differently when you need to search an old payment, prevent water damage, or satisfy a local cash-handoff rule. Understanding the strengths and limitations of each helps you pick the right format.',
    ],
    sections: [
      {
        id: 'comparison',
        heading: 'Side-by-Side Comparison',
        paragraphs: ['Here is how digital and paper receipts compare across day-to-day rental tasks:'],
        table: {
          headers: ['Factor', 'Digital PDF Receipts', 'Paper Receipt Books'],
          rows: [
            ['Delivery speed', 'Instant via email or download', 'In-person handoff or mail'],
            ['Legibility', 'Always typed, consistent, error-free', 'Depends on handwriting clarity'],
            ['Search & backup', 'Searchable by filename; easy cloud/local backup', 'Requires physical binder; vulnerable to loss'],
            ['In-person cash handoff', 'Print before meeting and sign both copies', 'Carbon copy works without a printer'],
            ['Tamper awareness', 'PDF lock + cross-checked bank reference', 'Carbon duplicate + ink signature'],
            ['Ongoing cost', 'Free (no pads or postage)', 'Cost of pads, pens, folders, postage'],
          ],
        },
      },
      {
        id: 'hybrid-approach',
        heading: 'The Practical Hybrid Standard',
        paragraphs: [
          'For most rentals, combining the convenience of digital storage with physical signing when cash changes hands gives you the best of both worlds:',
        ],
        bullets: [
          'Electronic rent payments (ACH, wire, SEPA, Interac, UPI, card): Issue a digital PDF receipt linked to the bank transaction reference number.',
          'Cash payments: Print the PDF (or use a duplicate book), sign both copies at handoff, and immediately scan/photograph the signed copy to store digitally.',
          'Retention rule: Maintain at least two copies in separate places (for example, local computer folder + encrypted backup drive or cloud folder).',
        ],
      },
    ],
    commonMistakes: [
      'Relying on a single paper envelope with no digital scans.',
      'Editing a sent digital PDF later instead of issuing a properly labeled correction receipt.',
      'Assuming email receipts automatically satisfy local cash-receipt statutes without checking local rules.',
    ],
    faqs: [
      {
        question: 'Are digital PDF rent receipts widely accepted for recordkeeping?',
        answer:
          'Yes. Most landlords, property managers, and tax authorities accept legible digital PDF records paired with underlying bank or payment confirmations. Check local tenancy law if a tenant requests a physical copy.',
      },
      {
        question: 'What if a tenant prefers paper copies?',
        answer:
          'Some jurisdictions require landlords to provide a paper receipt if requested, especially for cash payments. Printing a generated PDF satisfies both digital archiving and physical preference.',
      },
    ],
    relatedIds: [
      'blog-rent-receipt-for-cash-payments',
      'blog-free-rent-receipt-template',
      'blog-tenant-rent-receipt-record-keeping',
      'blog-landlord-rental-payment-records',
    ],
    sources: [
      { label: 'IRS — Digital/Electronic Recordkeeping Guidelines', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep', jurisdiction: 'United States' },
    ],
  },
  {
    id: 'blog-rent-receipts-for-roommates',
    filename: 'rent-receipts-for-roommates.html',
    title: 'Rent Receipts for Roommates and Shared Housing',
    metaTitle: 'Rent Receipts for Roommates & Shared Housing (Individual vs Joint)',
    metaDescription:
      'How to issue clear rent receipts for roommates, flatmates, and shared houses — covering individual room leases, joint leases, and split-payment scenarios.',
    excerpt:
      'Avoid roommate rent disputes by issuing individual receipts matched to each share, clarifying joint-lease liability, and documenting utility splits cleanly.',
    category: 'Tenants',
    primaryKeyword: 'rent receipts for roommates',
    secondaryKeywords: ['shared housing rent receipt', 'split rent receipt', 'co-tenant rent proof'],
    searchIntent: 'Informational',
    audience: 'Roommates, students, flatmates, and HMO landlords',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Generate clean individual receipts for each roommate’s share with unique receipt numbers and exact payment references.',
    intro: [
      'Shared apartments, student houses, and HMOs often involve two, three, or four adults splitting rent under one roof. Without clear receipts showing who paid which portion, roommates can run into headaches when one person moves out, requests proof of payment for a housing stipend or tax credit, or disputes a late fee.',
    ],
    sections: [
      {
        id: 'two-lease-models',
        heading: 'Individual Room Leases vs. Joint Leases',
        paragraphs: ['First, check how your lease structures rent responsibility:'],
        table: {
          headers: ['Lease Type', 'How Rent Is Paid', 'Best Receipt Approach'],
          rows: [
            ['Individual / By-the-Room Lease', 'Each tenant pays their own rent directly to landlord', 'Separate receipt per tenant listing their room/unit and exact amount'],
            ['Joint Lease (Direct Split)', 'Each co-tenant sends their share straight to landlord', 'Separate receipt per co-tenant showing "Share of total unit rent" plus total unit balance'],
            ['Joint Lease (One Primary Payer)', 'Roommates reimburse one roommate who pays the landlord', 'Landlord issues full-unit receipt listing all co-tenants; roommates keep bank transfer proof of their share'],
          ],
        },
      },
      {
        id: 'roommate-sample',
        heading: 'Example Shared-Housing Rent Receipt',
        paragraphs: ['Include the unit total and the individual share so there is zero ambiguity:'],
        sampleReceipt: {
          title: 'SHARED HOUSING RENT RECEIPT (Example)',
          lines: [
            { label: 'Receipt Number', value: 'RR-2026-APT2B-RM2-09' },
            { label: 'Date Paid', value: 'September 1, 2026' },
            { label: 'Paying Tenant', value: 'Jamie Lee (Co-tenant — Bedroom B)' },
            { label: 'Property Address', value: '310 Birch Street, Apt 2B' },
            { label: 'Rental Period', value: 'September 1, 2026 – September 30, 2026' },
            { label: 'Individual Share Paid', value: '$900.00 (Nine Hundred Dollars)' },
            { label: 'Note', value: '1 of 3 shares toward $2,700.00 total monthly unit rent' },
            { label: 'Payment Method & Ref', value: 'Electronic Transfer (Ref: ET-33091)' },
            { label: 'Landlord Signature', value: 'Authorized Property Owner' },
          ],
        },
      },
    ],
    commonMistakes: [
      'Issuing a receipt to only one roommate when two co-tenants split the payment and both need individual documentation.',
      'Mixing shared electricity, internet, or grocery splits inside the base rent figure.',
      'Failing to update roommate names on receipts after a lease takeover or replacement tenant moves in.',
    ],
    faqs: [
      {
        question: 'Can a landlord refuse to split receipts on a joint lease?',
        answer:
          'Policies vary by lease and local law. On a joint lease where one lump sum is paid, landlords commonly issue one receipt naming all co-tenants or the payer. Keeping traceable transfers between roommates fills in the documentation for each share.',
      },
      {
        question: 'Should a roommate paying cash to the primary tenant get a written acknowledgment?',
        answer:
          'Yes. If one roommate hands cash to another to cover rent, even a simple signed transfer note protects both parties — though bank transfers leave a clearer independent record.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-partial-rent-payment-receipt',
      'blog-security-deposit-receipt-guide',
      'blog-tenant-rent-receipt-record-keeping',
    ],
    sources: [
      { label: 'Ontario Residential Tenancies Act, 2006 (Receipt Provision)', url: 'https://www.ontario.ca/laws/statute/06r17', jurisdiction: 'Ontario, Canada' },
    ],
  },
  {
    id: 'blog-commercial-rent-receipts-guide',
    filename: 'commercial-rent-receipts-guide.html',
    title: 'Commercial Rent Receipts Explained',
    metaTitle: 'Commercial Rent Receipts Explained: Itemization, Tax & Examples',
    metaDescription:
      'How commercial rent receipts differ from residential receipts — entity names, suite numbers, CAM/service charges, invoice cross-references, and tax-invoice distinctions.',
    excerpt:
      'Document office, retail, and warehouse rent cleanly for business bookkeeping, separating base rent from operating costs, parking, and applicable taxes.',
    category: 'Landlords',
    primaryKeyword: 'commercial rent receipt',
    secondaryKeywords: ['office rent receipt', 'business rent receipt', 'commercial lease payment proof'],
    searchIntent: 'Informational',
    audience: 'Commercial landlords, small business tenants, and bookkeepers',
    readTime: '7 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Generate clean business rent receipts with sequential numbering, entity names, and payment reference IDs.',
    intro: [
      'Commercial rent receipts follow stricter accounting habits than ordinary residential receipts because businesses deduct rent as an operating expense, reconcile payments against accounts-payable invoices, and frequently pay extra charges such as common-area maintenance (CAM), property taxes, or applicable consumption taxes (VAT, GST, or sales tax).',
    ],
    sections: [
      {
        id: 'key-differences',
        heading: 'What Sets a Commercial Rent Receipt Apart',
        paragraphs: ['Include these business-level fields whenever issuing receipts to a company or sole proprietor:'],
        bullets: [
          'Registered legal entity names for both landlord and tenant (for example, "Acme Design Studio Inc." rather than only an employee’s first name).',
          'Exact commercial suite, floor, warehouse bay, or retail unit identifier.',
          'Cross-reference to the matching invoice number (for example, "Payment against INV-2026-041").',
          'Clear separation between Base Rent, CAM/Service Charges, Utilities, Parking, and any applicable tax line items.',
          'Payment method details (ACH/wire batch ID, corporate check number, or card authorization code).',
          'Business tax registration number if required by local tax rules (such as VAT, GST, or EIN — verify with your tax advisor).',
        ],
      },
      {
        id: 'commercial-sample',
        heading: 'Example Commercial Rent Receipt',
        paragraphs: ['Notice how every recurring line item is broken out for clean general-ledger coding:'],
        sampleReceipt: {
          title: 'COMMERCIAL RENT PAYMENT RECEIPT (Example)',
          lines: [
            { label: 'Receipt Number', value: 'CR-2026-010' },
            { label: 'Invoice Reference', value: 'INV-2026-010' },
            { label: 'Date Received', value: 'October 1, 2026' },
            { label: 'Tenant Entity', value: 'Northstar Analytics LLC' },
            { label: 'Landlord Entity', value: 'Metro Plaza Holdings Inc.' },
            { label: 'Premises', value: '500 Commerce Blvd, Suite 420' },
            { label: 'Billing Period', value: 'October 1, 2026 – October 31, 2026' },
            { label: 'Base Rent', value: '$4,200.00' },
            { label: 'CAM / Maintenance', value: '$450.00' },
            { label: 'Reserved Parking (2 spots)', value: '$200.00' },
            { label: 'Total Received', value: '$4,850.00 (Four Thousand Eight Hundred Fifty Dollars)' },
            { label: 'Payment Mode', value: 'Corporate ACH Wire (Ref: WIRE-884019)' },
          ],
          note: 'Where commercial rent is subject to VAT, GST, or sales tax, confirm whether a separate statutory Tax Invoice is legally required in your jurisdiction.',
        },
      },
    ],
    commonMistakes: [
      'Addressing the receipt to an employee personally instead of the paying company entity.',
      'Lumping base rent, refundable deposit, and utilities into one unitemized figure.',
      'Assuming a generic payment receipt satisfies formal VAT/GST tax-invoice rules without verifying with an accountant.',
    ],
    faqs: [
      {
        question: 'Can businesses deduct commercial rent using a rent receipt?',
        answer:
          'Business expense deductibility rules depend on the tax jurisdiction, business structure, and accounting method. Generally, tax authorities expect a package of supporting records — the signed lease, invoices, payment receipts, and bank statements.',
      },
      {
        question: 'Should commercial receipts reference the lease ID?',
        answer:
          'Yes. Including the lease ID or suite code helps corporate bookkeepers reconcile multiple locations or renewals cleanly.',
      },
    ],
    relatedIds: [
      'blog-rent-receipt-vs-rent-invoice',
      'blog-landlord-rental-payment-records',
      'blog-annual-rent-payment-statement',
      'blog-what-information-rent-receipt-include',
    ],
    sources: [
      { label: 'IRS — Business Expenses Recordkeeping', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep', jurisdiction: 'United States' },
      { label: 'GOV.UK — Business Records & VAT Invoices', url: 'https://www.gov.uk/vat-record-keeping/vat-invoices', jurisdiction: 'United Kingdom' },
    ],
  },
  {
    id: 'blog-landlord-rental-payment-records',
    filename: 'landlord-rental-payment-records.html',
    title: 'How Landlords Can Maintain Rental Payment Records',
    metaTitle: 'How Landlords Can Maintain Rental Payment Records (Simple System)',
    metaDescription:
      'A practical, clutter-free bookkeeping workflow for landlords and small property managers to track monthly rent payments, arrears, deposits, and annual records.',
    excerpt:
      'Build a clean rental recordkeeping system using sequential receipts, a simple monthly rent roll ledger, separated deposit folders, and consistent backups.',
    category: 'Landlords',
    primaryKeyword: 'rental payment records',
    secondaryKeywords: ['landlord bookkeeping', 'how to track rental payments', 'rent roll ledger'],
    searchIntent: 'Informational',
    audience: 'Independent landlords and small property managers',
    readTime: '7 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Generate Multiple Rent Receipts',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Keep every unit’s monthly receipts consistently numbered and archived in clean, print-ready PDFs.',
    intro: [
      'Good rental recordkeeping does not require expensive enterprise property software. Whether you own one spare-room apartment or manage six units, a disciplined routine combining a simple rent ledger with sequentially numbered receipts saves hours at tax season and protects you if a payment is ever questioned.',
    ],
    sections: [
      {
        id: 'folder-structure',
        heading: 'Recommended Annual Folder Structure',
        paragraphs: ['Organize every tax year and property inside one predictable hierarchy:'],
        bullets: [
          'Rentals / 2026 / Unit-3B / 01_Lease_and_Deposit (signed lease, deposit receipt, move-in photos)',
          'Rentals / 2026 / Unit-3B / 02_Monthly_Receipts (RR-2026-01.pdf through RR-2026-12.pdf)',
          'Rentals / 2026 / Unit-3B / 03_Expenses (repair invoices, insurance, municipal property taxes)',
          'Rentals / 2026 / Unit-3B / 04_Annual_Summary (year-end statement & bank reconciliation)',
        ],
      },
      {
        id: 'ledger-columns',
        heading: 'Core Columns for Your Rent Roll Ledger',
        paragraphs: ['Track these columns in any spreadsheet alongside your issued PDF receipts:'],
        table: {
          headers: ['Column', 'Example Entry'],
          rows: [
            ['Unit / Property', '214 Maple St — Unit 3B'],
            ['Rental Period', 'May 2026'],
            ['Amount Due', '$1,650.00'],
            ['Date Paid', '2026-05-01'],
            ['Amount Paid', '$1,650.00'],
            ['Balance Remaining', '$0.00'],
            ['Method & Ref', 'ACH #984312'],
            ['Receipt Number', 'RR-2026-005'],
          ],
        },
      },
      {
        id: 'retention',
        heading: 'How Long Should Landlords Keep Payment Records?',
        paragraphs: [
          'Retention periods vary by country and tax statute. As general official examples (always confirm with your own tax authority):',
        ],
        bullets: [
          'United States (IRS): Generally keep records that support income/deductions for at least 3 years from filing (longer in certain situations — see IRS guidance).',
          'United Kingdom (HMRC): Self-Assessment landlords generally must keep property records for at least 5 years after the 31 January submission deadline of the relevant tax year.',
          'Canada (CRA): Generally keep supporting tax records for at least 6 years from the end of the last tax year to which they relate.',
        ],
      },
    ],
    commonMistakes: [
      'Mixing personal spending and rental deposits inside a single bank account.',
      'Recording net payouts after management fees without keeping gross rent receipts.',
      'Discarding old receipts immediately when a tenant moves out before statutory retention windows expire.',
    ],
    faqs: [
      {
        question: 'Should landlords track late fees separately from base rent?',
        answer:
          'Yes. Recording base rent, late fees, utility reimbursements, and deposits in separate columns prevents accounting confusion and simplifies annual reporting.',
      },
      {
        question: 'Is a spreadsheet plus PDF receipts sufficient for a small landlord?',
        answer:
          'For many single-unit or small landlords, a dedicated bank account, an updated rent ledger, and archived sequential PDF receipts form a clear, auditable foundation. As portfolios grow, dedicated accounting software or a bookkeeper may help.',
      },
    ],
    relatedIds: [
      'blog-annual-rent-payment-statement',
      'blog-how-to-create-monthly-rent-receipts',
      'blog-commercial-rent-receipts-guide',
      'blog-correct-an-incorrect-rent-receipt',
    ],
    sources: [
      { label: 'IRS — How Long Should I Keep Records?', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records', jurisdiction: 'United States' },
      { label: 'GOV.UK — Keeping Your Pay and Tax Records (Self Assessment)', url: 'https://www.gov.uk/self-employed-records/how-long-to-keep-your-records', jurisdiction: 'United Kingdom' },
      { label: 'Canada Revenue Agency — Keeping Records', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records/where-keep-your-records-long-request-permission-destroy-them-early.html', jurisdiction: 'Canada' },
    ],
  },
  {
    id: 'blog-correct-an-incorrect-rent-receipt',
    filename: 'correct-an-incorrect-rent-receipt.html',
    title: 'How to Correct an Incorrect Rent Receipt',
    metaTitle: 'How to Correct an Incorrect Rent Receipt (Void & Reissue Guide)',
    metaDescription:
      'Made a typo in the rent amount, date, name, or address on an issued receipt? Follow the clean void-and-reissue workflow to preserve a trustworthy audit trail.',
    excerpt:
      'Never silently delete or overwrite an issued receipt. Learn how to void an erroneous receipt, issue a corrected replacement, and notify the other party clearly.',
    category: 'Payments & Records',
    primaryKeyword: 'correct an incorrect rent receipt',
    secondaryKeywords: ['void rent receipt', 'amend rent receipt', 'fix typo on rent receipt'],
    searchIntent: 'Informational',
    audience: 'Landlords, property managers, and tenants',
    readTime: '5 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Generate a clean replacement receipt with a fresh revision number referencing the original voided receipt.',
    intro: [
      'Small mistakes happen—a transposed digit in the rent amount, a misspelled tenant surname, the wrong month selected in a batch, or an outdated unit number. The right fix is simple and transparent: keep the original for the record, mark it void/superseded, and issue a clearly labeled replacement receipt.',
    ],
    sections: [
      {
        id: 'void-reissue-steps',
        heading: 'Clean 5-Step Void-and-Reissue Process',
        paragraphs: ['Use this bookkeeping-safe method whenever an issued receipt needs correction:'],
        steps: [
          'Keep a copy of the original incorrect receipt in your archive (do not shred or permanently delete it).',
          'Mark the original copy clearly as "VOID — SUPERSEDED BY [New Receipt No.]" with the date voided and reason.',
          'Create a fresh receipt with a linked replacement number (for example, if RR-2026-005 had an error, issue RR-2026-005-R1).',
          'Include a brief note on the replacement: "Reissued to correct [typo in amount / date / name] on voided receipt RR-2026-005."',
          'Deliver the corrected receipt in writing to the tenant (and confirm they discard/replace the superseded copy when submitting records) while saving both copies together in your file.',
        ],
      },
      {
        id: 'sample-note',
        heading: 'Example Replacement Receipt Notation',
        paragraphs: ['A one-line audit note prevents confusion if a third party sees both PDFs:'],
        callout: {
          title: 'Replacement Note Example',
          body: 'Replacement Receipt RR-2026-005-R1 — Supersedes and voids Receipt RR-2026-005 dated May 1, 2026 (corrected rental period from April 2026 to May 2026). No additional payment was collected.',
          tone: 'tip',
        },
      },
    ],
    commonMistakes: [
      'Using correction fluid / white-out on a paper cash receipt — looks altered and undermines credibility.',
      'Reusing the exact same receipt number for two PDFs with different numbers.',
      'Correcting the landlord’s copy without sending the replacement copy to the tenant.',
    ],
    faqs: [
      {
        question: 'Can a tenant edit a rent receipt they received from a landlord?',
        answer:
          'No. Never alter a signed payment receipt issued by someone else. Always ask the landlord or property manager in writing to issue a corrected replacement receipt.',
      },
      {
        question: 'What if the mistake was only discovered months later at tax season?',
        answer:
          'Follow the same void-and-reissue workflow using today’s actual reissue date alongside the original payment date, clearly stating the reason for the correction so there is no appearance of backdating.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-partial-rent-payment-receipt',
      'blog-landlord-rental-payment-records',
      'blog-annual-rent-payment-statement',
    ],
    sources: [
      { label: 'IRS — Small Business Recordkeeping Standards', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep', jurisdiction: 'United States' },
    ],
  },
  {
    id: 'blog-annual-rent-payment-statement',
    filename: 'annual-rent-payment-statement.html',
    title: 'How to Prepare an Annual Rent Payment Statement',
    metaTitle: 'How to Prepare an Annual Rent Payment Statement (Summary Template)',
    metaDescription:
      'Step-by-step guide to creating a clear year-end rent payment statement summarizing 12 monthly payments, dates, references, and totals for landlords and tenants.',
    excerpt:
      'Summarize an entire year of rent payments on a single clean statement table — ideal for year-end reconciliation, tax folders, and tenant requests.',
    category: 'Landlords',
    primaryKeyword: 'annual rent payment statement',
    secondaryKeywords: ['yearly rent summary', 'year end rent statement', 'annual rent receipt summary'],
    searchIntent: 'Informational',
    audience: 'Landlords, property managers, and tenants',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Generate Multiple Rent Receipts',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Compile all monthly PDF receipts first, then summarize the totals cleanly on a single annual statement sheet.',
    intro: [
      'An annual rent payment statement condenses 12 monthly receipts into a single one-page summary table showing every payment date, period covered, payment method, and the grand total paid during the calendar or fiscal year. It is one of the easiest ways for landlords to answer year-end tenant requests and double-check bank deposits against expected lease income.',
    ],
    sections: [
      {
        id: 'statement-vs-receipt',
        heading: 'Annual Statement vs. Individual Monthly Receipts',
        paragraphs: [
          'An annual statement complements—rather than replaces—monthly receipts. Monthly receipts document each individual transfer as it occurs; the annual statement summarizes those verified records into one easy-to-scan overview for year-end review.',
        ],
      },
      {
        id: 'sample-statement',
        heading: 'Example Annual Rent Payment Summary (Sample Table)',
        paragraphs: ['Model your summary table on these clear columns (shortened example):'],
        table: {
          headers: ['Period', 'Receipt No.', 'Date Paid', 'Method', 'Amount Paid', 'Balance'],
          rows: [
            ['Jan 2026', 'RR-2026-001', '2026-01-01', 'Bank Transfer', '$1,500.00', '$0.00'],
            ['Feb 2026', 'RR-2026-002', '2026-02-01', 'Bank Transfer', '$1,500.00', '$0.00'],
            ['Mar 2026', 'RR-2026-003', '2026-03-02', 'Bank Transfer', '$1,500.00', '$0.00'],
            ['Apr–Dec 2026', 'RR-2026-004 to 012', 'Monthly', 'Bank Transfer', '$13,500.00', '$0.00'],
            ['TOTAL (2026)', '12 Receipts', 'Jan–Dec 2026', '—', '$18,000.00', '$0.00'],
          ],
        },
      },
      {
        id: 'checklist',
        heading: 'Year-End Preparation Checklist',
        paragraphs: ['Before signing off on an annual statement, verify each item:'],
        bullets: [
          'Confirm calendar year (Jan–Dec) versus regional fiscal year (e.g., Apr–Mar or 6 Apr–5 Apr) matches the requester’s needs.',
          'Exclude refundable security deposits held in trust (list them separately as a memo line if helpful).',
          'Separate late fees, utility pass-throughs, and base rent into distinct totals.',
          'Cross-check every line against your bank deposits so the annual total matches actual cleared funds.',
        ],
      },
    ],
    commonMistakes: [
      'Including a refundable security deposit inside the "Total Rent Paid" line.',
      'Assuming 12 × monthly rent without accounting for a mid-year rent increase or pro-rated month.',
      'Listing unpaid months inside the total paid column.',
    ],
    faqs: [
      {
        question: 'Can a tenant request a year-end summary statement?',
        answer:
          'Yes — tenants frequently ask for an annual total for budgeting, housing credits, or moving records. Providing a clear summary alongside monthly receipts saves back-and-forth emails.',
      },
      {
        question: 'Do I include pending or late payments not yet received?',
        answer:
          'No. Only list payments actually received inside the statement period (or show a separate "Unpaid Balance" column clearly labeled as due).',
      },
    ],
    relatedIds: [
      'blog-landlord-rental-payment-records',
      'blog-how-to-create-monthly-rent-receipts',
      'blog-tenant-rent-receipt-record-keeping',
      'blog-commercial-rent-receipts-guide',
    ],
    sources: [
      { label: 'IRS Publication 527 — Residential Rental Property', url: 'https://www.irs.gov/publications/p527', jurisdiction: 'United States' },
      { label: 'Canada Revenue Agency — Rental Income (T4036)', url: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4036/rental-income.html', jurisdiction: 'Canada' },
    ],
  },
  {
    id: 'blog-tenant-rent-receipt-record-keeping',
    filename: 'tenant-rent-receipt-record-keeping.html',
    title: 'Rent Receipt Record-Keeping for Tenants',
    metaTitle: 'Rent Receipt Record-Keeping for Tenants: What to Save & How Long',
    metaDescription:
      'A practical guide for renters on organizing monthly rent receipts, deposit proof, lease documents, and bank confirmations safely from move-in through move-out.',
    excerpt:
      'Stay protected against billing mistakes and deposit disputes with a simple move-in-to-move-out folder checklist designed specifically for tenants.',
    category: 'Tenants',
    primaryKeyword: 'rent receipt record keeping for tenants',
    secondaryKeywords: ['how long to keep rent receipts', 'proof of rent payment', 'tenant rental records'],
    searchIntent: 'Informational',
    audience: 'Residential tenants, students, and relocating renters',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Download a Free Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Keep a consistent digital PDF copy of every rent payment in your tenant folder from day one.',
    intro: [
      'Most renters only think about rent receipts when something goes wrong—a disputed late fee, a missing deposit refund, a mortgage application requesting rental payment history, or a tax credit review. Setting up a simple digital folder on move-in day takes five minutes and pays off for years.',
    ],
    sections: [
      {
        id: 'what-to-save',
        heading: 'The 5 Documents Every Tenant Should Keep',
        paragraphs: ['Save PDFs or clear scans of these items for each place you rent:'],
        bullets: [
          'Signed lease agreement (plus any renewal addenda or rent-increase notices).',
          'Separate security deposit receipt (and deposit-protection confirmation where applicable).',
          'Move-in and move-out inspection checklists with dated photos/videos.',
          'Monthly rent receipts paired with matching bank transfer confirmations, canceled checks, or card receipts.',
          'Key written communications regarding repairs, rent credits, or notice to vacate.',
        ],
      },
      {
        id: 'how-long',
        heading: 'How Long Should Tenants Keep Rent Receipts?',
        paragraphs: ['As practical guidance (check local statutory limitation periods or tax rules for your region):'],
        table: {
          headers: ['Situation', 'Typical Keeping Window'],
          rows: [
            ['Active tenancy', 'Keep every receipt for the entire duration of your lease'],
            ['After moving out', 'Keep until your deposit is fully returned and final account is settled — plus a safety buffer (many renters keep records 1–3+ years)'],
            ['If claiming a tax credit or home-office expense', 'Follow your tax authority’s retention rule (for example, often 3–6+ years depending on country — verify locally)'],
            ['For future landlord/mortgage references', 'Keeping the last 12–24 months easily accessible helps prove steady payment history'],
          ],
        },
      },
      {
        id: 'naming',
        heading: 'Simple File-Naming Habit',
        paragraphs: [
          'Save each PDF in one folder named after the rental address, using sortable ISO dates: 2026-01_Rent_Receipt.pdf, 2026-02_Rent_Receipt.pdf, and 2026-01_Bank_Confirmation.pdf. Searching any month takes two seconds.',
        ],
      },
    ],
    commonMistakes: [
      'Keeping screenshots only inside an old phone without backing them up to another device or folder.',
      'Deleting payment history after switching banks or closing a checking account.',
      'Assuming a landlord will always resend years-old receipts promptly after you move out.',
    ],
    faqs: [
      {
        question: 'What counts as proof of rent payment besides a rent receipt?',
        answer:
          'Supporting proof commonly includes bank statements showing the recurring debit, wire/ACH confirmation emails, canceled checks (front and back), money order stubs, and online tenant-portal ledgers. Combining payment proof with a signed receipt is strongest.',
      },
      {
        question: 'What should I do if I paid rent and my landlord hasn’t sent a receipt?',
        answer:
          'Send a polite written request (email or text) specifying the payment date, amount, method, and period covered, and save a copy of your request alongside your bank transfer confirmation.',
      },
    ],
    relatedIds: [
      'blog-rent-receipt-for-cash-payments',
      'blog-security-deposit-receipt-guide',
      'blog-digital-vs-paper-rent-receipts',
      'blog-rent-receipts-for-roommates',
    ],
    sources: [
      { label: 'Ontario Landlord and Tenant Board — Receipts Guidance (s. 109 RTA)', url: 'https://www.ontario.ca/laws/statute/06r17', jurisdiction: 'Ontario, Canada' },
      { label: 'Canada Revenue Agency — Keeping Tax Records', url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/long-should-you-keep-your-income-tax-records.html', jurisdiction: 'Canada' },
    ],
  },
];
