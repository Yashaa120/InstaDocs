import { GlobalArticle } from './globalArticleTypes';

export const GLOBAL_ARTICLES_PART_1: GlobalArticle[] = [
  {
    id: 'blog-how-to-write-a-rent-receipt',
    filename: 'how-to-write-a-rent-receipt.html',
    title: 'How to Write a Rent Receipt: Complete Guide and Examples',
    metaTitle: 'How to Write a Rent Receipt: Complete Guide & Examples (2026)',
    metaDescription:
      'Step-by-step guide on how to write a clear, accurate rent receipt for tenants and landlords worldwide. Includes printable wording, real examples, and common mistakes to avoid.',
    excerpt:
      'Learn every detail to put on a rent receipt, follow a clear step-by-step writing checklist, and review realistic filled examples for monthly bank transfers and cash payments.',
    category: 'Templates & Guides',
    primaryKeyword: 'how to write a rent receipt',
    secondaryKeywords: ['rent receipt wording', 'rent receipt example', 'sample rent receipt', 'landlord rent receipt'],
    searchIntent: 'Informational',
    audience: 'Landlords, property managers, and tenants worldwide',
    readTime: '7 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Skip formatting manually in a word processor — enter the payment details once and export a clean PDF directly in your browser.',
    intro: [
      'A rent receipt is a written acknowledgment confirming that a landlord or authorized property manager received a specific rent payment from a tenant for a defined rental period. Even when rent is paid electronically, a well-formatted receipt eliminates ambiguity about which month was paid, whether the payment covered the full balance, and what method was used.',
      'This guide walks through how to write a clear rent receipt from scratch, includes copy-ready wording examples, and flags the mistakes that commonly cause disputes during move-out, bookkeeping, or administrative reviews.',
    ],
    sections: [
      {
        id: 'essential-elements',
        heading: 'Core Details to Include on Every Rent Receipt',
        paragraphs: [
          'Requirements vary by country, state, or province, so always verify local landlord-tenant rules if your jurisdiction prescribes a statutory form. In most residential and commercial rentals, a complete receipt contains the following details:',
        ],
        bullets: [
          'Unique receipt number (for example, RR-2026-004) to keep records sequential and searchable.',
          'Payment date — the date funds were actually received, not just the lease due date.',
          'Full legal name of the tenant (payer) and any co-tenants covered by that payment.',
          'Full name of the landlord or management company receiving the funds.',
          'Complete rental property address, including apartment, unit, or suite number and postal code.',
          'Amount paid in both figures and words (for example, $1,650.00 / One Thousand Six Hundred Fifty Dollars).',
          'Exact rental period covered (for example, May 1, 2026 to May 31, 2026).',
          'Payment method (bank transfer, ACH, check, card, cash) and reference number if available.',
          'Payment status — paid in full or partial payment with remaining balance noted.',
          'Signature or electronic acknowledgment from the landlord or authorized agent.',
        ],
      },
      {
        id: 'step-by-step',
        heading: 'Step-by-Step Instructions to Write a Rent Receipt',
        paragraphs: [
          'Follow this simple workflow whenever issuing a receipt for a single month or a one-time payment:',
        ],
        steps: [
          'Confirm the payment has cleared or been physically counted before signing and issuing the receipt.',
          'Add a clear document title ("Rent Receipt") at the top alongside a unique receipt number and the issue date.',
          'Write the receipt statement identifying who paid, how much was paid (figures and words), and the exact property address.',
          'Specify the rental period covered and separate base rent from any separate charges such as parking, utilities, or late fees.',
          'Record the payment method and reference number (check number, wire confirmation, or digital transfer ID).',
          'Indicate whether any balance remains unpaid for that billing period.',
          'Sign the document (handwritten for paper, or typed/drawn signature where electronic receipts are accepted) and deliver a copy to the tenant while retaining an identical copy for your ledger.',
        ],
      },
      {
        id: 'sample-receipt',
        heading: 'Example of a Completed Rent Receipt',
        paragraphs: [
          'Below is a practical example for a standard monthly bank transfer. Adapt the currency symbol, date format, and any required local tax or landlord registration identifiers for your location.',
        ],
        sampleReceipt: {
          title: 'RENT RECEIPT (Example — Full Monthly Payment)',
          lines: [
            { label: 'Receipt Number', value: 'RR-2026-005' },
            { label: 'Date Issued', value: 'May 1, 2026' },
            { label: 'Received From (Tenant)', value: 'Jordan Taylor' },
            { label: 'Received By (Landlord)', value: 'Morgan Ellis Property Management LLC' },
            { label: 'Property Address', value: '214 Maple Street, Apt 3B, Portland, OR 97205' },
            { label: 'Rental Period Covered', value: 'May 1, 2026 – May 31, 2026' },
            { label: 'Amount Paid', value: '$1,650.00 (One Thousand Six Hundred Fifty Dollars)' },
            { label: 'Payment Method', value: 'ACH Bank Transfer (Ref: ACH-984312)' },
            { label: 'Balance Remaining', value: '$0.00 (Paid in Full)' },
            { label: 'Authorized Signature', value: 'Morgan Ellis, Property Manager' },
          ],
          note: 'Illustrative example only. Add jurisdiction-specific disclosures (such as tax IDs or statutory statements) only when required by local law.',
        },
      },
      {
        id: 'simple-wording',
        heading: 'Simple Sentence Template for Handwritten or Email Receipts',
        paragraphs: [
          'If you need concise wording for an email confirmation or paper receipt book, copy and fill in the bracketed fields:',
        ],
        callout: {
          title: 'Copy-Ready Wording',
          body: 'Receipt #[Number] — Dated [Date Paid]. Received from [Tenant Name] the sum of [Amount in Figures and Words] via [Payment Method, Ref #] as [full / partial] rent payment for [Property Address] covering the period [Start Date] to [End Date]. Remaining balance for this period: [Amount Due or $0.00]. Signed: [Landlord or Agent Name], [Signature].',
          tone: 'info',
        },
      },
    ],
    commonMistakes: [
      'Writing only the date of issue without stating the rental period the payment actually covers.',
      'Combining security deposit, pet fee, and monthly rent into a single unlabeled lump sum.',
      'Issuing a receipt for a check before noting "subject to check clearance" if funds have not yet settled.',
      'Omitting the remaining balance when a tenant makes a partial payment.',
      'Overwriting or deleting an issued receipt instead of issuing a corrected replacement referencing the original number.',
    ],
    faqs: [
      {
        question: 'Does a rent receipt need to be notarized?',
        answer:
          'In most ordinary residential rentals, a rent receipt does not need notarization. It serves as a routine acknowledgment of payment between landlord and tenant. Notarization is typically needed only if a specific court, agency, or contract explicitly requests it.',
      },
      {
        question: 'Can a landlord send a rent receipt by email or PDF?',
        answer:
          'In most jurisdictions, electronic receipts sent as PDFs or written emails are widely accepted for recordkeeping, provided they contain complete payment details and the tenant can save or print them. Some local laws still require paper copies upon request or for cash payments — verify your regional tenancy statute.',
      },
      {
        question: 'Should both landlord and tenant keep a copy?',
        answer:
          'Yes. Landlords need receipts to reconcile bank deposits and prepare income records; tenants need them to prove payment history, resolve billing mistakes, and support housing or expense documentation.',
      },
    ],
    relatedIds: [
      'blog-what-information-rent-receipt-include',
      'blog-free-rent-receipt-template',
      'blog-rent-receipt-for-cash-payments',
      'blog-correct-an-incorrect-rent-receipt',
    ],
    sources: [
      { label: 'New York Real Property Law § 235-e (Example State Receipt Rule)', url: 'https://www.nysenate.gov/legislation/laws/RPP/235-E', jurisdiction: 'New York, US' },
      { label: 'Ontario Residential Tenancies Act, 2006, s. 109 (Receipt Obligation)', url: 'https://www.ontario.ca/laws/statute/06r17', jurisdiction: 'Ontario, Canada' },
    ],
  },
  {
    id: 'blog-free-rent-receipt-template',
    filename: 'free-rent-receipt-template.html',
    title: 'Free Rent Receipt Template: Printable PDF Guide',
    metaTitle: 'Free Rent Receipt Template (Printable PDF & Multi-Currency Guide)',
    metaDescription:
      'Choose the right printable rent receipt template format for landlords and tenants. Compare blank, monthly, minimalist, and itemized layouts and download a clean PDF.',
    excerpt:
      'Compare common printable rent receipt layouts, understand when to use a single-page versus batch template, and learn how to prepare crisp A4 or US Letter PDFs.',
    category: 'Templates & Guides',
    primaryKeyword: 'free rent receipt template',
    secondaryKeywords: ['rent receipt pdf', 'rental receipt template', 'printable rent receipt', 'blank rent receipt'],
    searchIntent: 'Transactional',
    audience: 'Landlords, tenants, and small property managers',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Download a Free Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Fill in your details once, switch between clean visual templates, and download a print-ready PDF with no watermark.',
    intro: [
      'A well-structured rent receipt template saves time every month and keeps your rental documentation uniform across an entire lease term. Instead of rebuilding a document from scratch or wrestling with misaligned spreadsheet cells, starting from a dedicated layout ensures no key field is accidentally omitted.',
      'This guide helps you pick the best template style for your situation, configure print settings properly for A4 and US Letter paper, and decide when to export individual receipts versus a multi-month packet.',
    ],
    sections: [
      {
        id: 'template-types',
        heading: 'Comparing Common Rent Receipt Template Styles',
        paragraphs: [
          'Different rental relationships call for slightly different presentation styles. Matching the template to the audience keeps records easy to scan:',
        ],
        table: {
          headers: ['Template Style', 'Best For', 'Key Visual Traits'],
          rows: [
            ['Modern Clean', 'Individual landlords & digital tenants', 'Clear payment summary card, balanced whitespace, PDF-ready'],
            ['Classic Ledger', 'Formal corporate or accounting records', 'Bordered grid layout with clearly separated signature and reference fields'],
            ['Minimalist Paper', 'Low-ink home printing', 'Crisp black-and-white typography with minimal background shading'],
            ['Multi-Month Batch', 'Annual summaries & tax-season folders', 'Sequential receipt numbers across up to 12 consecutive months in one PDF'],
          ],
        },
      },
      {
        id: 'print-setup',
        heading: 'Paper Size and PDF Printing Checklist',
        paragraphs: [
          'If you plan to print physical copies for a tenant or filing binder, check these quick print settings before downloading or printing:',
        ],
        bullets: [
          'Choose US Letter (8.5 × 11 in) in the United States and Canada, or A4 (210 × 297 mm) in Europe, the UK, Australia, India, and most other countries.',
          'Keep scaling at 100% or "Fit to printable area" so borders and signature lines are not clipped.',
          'Use black-and-white or grayscale mode for minimalist templates to conserve toner while keeping figures sharp.',
          'Verify currency symbols ($, €, £, ₹) render correctly in the PDF preview before sending the file.',
          'Name saved PDF files consistently — for example, 2026-05_RentReceipt_Unit3B_RR-2026-005.pdf.',
        ],
      },
      {
        id: 'fillable-fields',
        heading: 'Customizable Blank Template Fields',
        paragraphs: [
          'Before printing a blank pad or saving a reusable PDF template, verify it includes writable space for these fields:',
        ],
        sampleReceipt: {
          title: 'BLANK RENT RECEIPT STRUCTURE',
          lines: [
            { label: 'Receipt No. / Issue Date', value: '[__________]  /  [____-__-__]' },
            { label: 'Tenant Full Name(s)', value: '[__________________________________]' },
            { label: 'Rental Property Address', value: '[__________________________________]' },
            { label: 'Amount Paid (Figures & Words)', value: '[________]  ([_____________________])' },
            { label: 'Rental Period Covered', value: '[Start Date] to [End Date]' },
            { label: 'Payment Method & Ref #', value: '[Cash / Check / Transfer / Card]  Ref: [______]' },
            { label: 'Balance Due (if partial)', value: '[________]' },
            { label: 'Landlord / Agent Signature', value: '[________________________]  Date: [________]' },
          ],
        },
      },
    ],
    commonMistakes: [
      'Reusing the exact same receipt number across multiple months when duplicating a template file.',
      'Forgetting to update the rental period dates after copying last month’s template.',
      'Saving only editable Word documents instead of locked PDFs — PDFs prevent accidental edits during sharing.',
      'Using tiny decorative fonts that become illegible when printed or scanned.',
    ],
    faqs: [
      {
        question: 'Is a PDF rent receipt better than a Word document?',
        answer:
          'For issuing and archiving finished receipts, PDF is generally preferred because formatting stays identical across phones, Windows, and Mac devices and is less prone to accidental editing.',
      },
      {
        question: 'Can I generate receipts in currencies other than USD?',
        answer:
          'Yes. RentReceipt.online supports USD ($), EUR (€), GBP (£), CAD ($), AUD ($), and INR (₹), with amount-in-words formatting matched to the selected currency.',
      },
      {
        question: 'Should I put a watermark on my printable template?',
        answer:
          'No. Clean, watermark-free receipts look more professional and stay legible when photocopied, scanned, or attached to accounting records.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-how-to-create-monthly-rent-receipts',
      'blog-what-information-rent-receipt-include',
      'blog-digital-vs-paper-rent-receipts',
    ],
    sources: [
      { label: 'IRS Publication 527 — Residential Rental Property (Recordkeeping Context)', url: 'https://www.irs.gov/publications/p527', jurisdiction: 'United States' },
    ],
  },
  {
    id: 'blog-rent-receipt-vs-rent-invoice',
    filename: 'rent-receipt-vs-rent-invoice.html',
    title: 'Rent Receipt vs Rent Invoice: Key Differences',
    metaTitle: 'Rent Receipt vs Rent Invoice: Key Differences & When to Use Each',
    metaDescription:
      'Clear comparison of rent invoices and rent receipts — timing, legal purpose, required fields, accounting treatment, and practical examples for residential and commercial leases.',
    excerpt:
      'Understand the exact difference between requesting payment (invoice) and confirming payment received (receipt), plus when landlords should issue both documents.',
    category: 'Templates & Guides',
    primaryKeyword: 'rent receipt vs rent invoice',
    secondaryKeywords: ['rent invoice', 'difference between rent invoice and receipt', 'landlord invoice', 'rental billing'],
    searchIntent: 'Informational',
    audience: 'Landlords, commercial tenants, and property managers',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Already collected rent? Issue a clean confirmation receipt in seconds to close out your invoice.',
    intro: [
      'Landlords and tenants frequently mix up "rent invoice" and "rent receipt," especially in commercial leasing or shared property management. Although the two documents share similar details—names, property address, rental period, and amount—they serve opposite roles in the payment cycle.',
      'Sending an invoice does not prove money was paid, and sending a receipt before payment arrives creates an inaccurate financial record. Here is how to tell them apart and use both cleanly.',
    ],
    sections: [
      {
        id: 'comparison-table',
        heading: 'Side-by-Side Comparison: Rent Invoice vs Rent Receipt',
        paragraphs: [
          'The fastest way to distinguish the two documents is to ask whether the payment has already occurred:',
        ],
        table: {
          headers: ['Attribute', 'Rent Invoice', 'Rent Receipt'],
          rows: [
            ['When it is issued', 'Before payment (billing / request for payment)', 'After payment is received'],
            ['Primary purpose', 'Notify tenant how much is due and by when', 'Confirm money was actually received'],
            ['Accounting role', 'Accounts receivable / payment request', 'Proof of settlement / payment record'],
            ['Unique number', 'Invoice number (e.g., INV-2026-005)', 'Receipt number (e.g., RR-2026-005)'],
            ['Key date', 'Due date & billing date', 'Date payment was received'],
            ['Payment instructions', 'Yes (bank details, remittance info)', 'No — lists method used & reference ID'],
            ['Balance field', 'Total amount due', 'Remaining balance ($0 if paid in full)'],
            ['Signature / mark', 'Issued by landlord/billing desk', 'Signed/acknowledged as "Paid"'],
          ],
        },
      },
      {
        id: 'when-both-needed',
        heading: 'When Should Landlords Issue Both?',
        paragraphs: [
          'In straightforward residential leases with fixed monthly rent, the lease agreement itself acts as the ongoing obligation, so many landlords only issue a rent receipt once payment arrives. However, issuing both a rent invoice and a rent receipt is helpful in these situations:',
        ],
        bullets: [
          'Commercial or office leases where tenants run formal accounts payable workflows requiring an invoice number before releasing funds.',
          'Variable monthly charges — such as rent plus metered water, electricity, parking, or common-area maintenance.',
          'Rent subject to VAT/GST or sales tax where local tax rules require a compliant tax invoice (always check your local tax authority).',
          'Renters requesting itemized advance notice before a corporate housing stipend reimburses payment.',
        ],
      },
      {
        id: 'workflow',
        heading: 'Clean Two-Step Billing Workflow',
        paragraphs: ['Keeping invoice and receipt numbers cross-referenced makes year-end reconciliation effortless:'],
        steps: [
          'Issue INV-2026-006 on the 25th of the prior month showing the base rent, any itemized extras, payment instructions, and the due date.',
          'Once funds clear, record the transaction reference in your ledger.',
          'Generate RR-2026-006 referencing "In settlement of INV-2026-006," with the actual payment date and any remaining balance.',
        ],
      },
    ],
    commonMistakes: [
      'Marking a rent invoice as "PAID" without recording the actual payment date and method (a proper receipt avoids confusion).',
      'Emailing a rent receipt in advance to remind a tenant that rent is due.',
      'Deleting an invoice after sending a receipt — keep both linked for a complete audit trail.',
    ],
    faqs: [
      {
        question: 'Can a tenant use a rent invoice as proof of payment?',
        answer:
          'Generally no. An invoice only shows that rent was requested or owed; it does not demonstrate that the tenant actually transferred funds. A rent receipt, backed by a bank or payment confirmation, shows payment occurred.',
      },
      {
        question: 'Does a rent receipt replace a formal tax invoice for VAT or GST?',
        answer:
          'Not necessarily. Where commercial rent is subject to VAT, GST, or similar consumption taxes, tax authorities usually require specific tax invoice fields (such as tax registration numbers and tax rate breakdowns). Check with your national tax authority or accountant.',
      },
    ],
    relatedIds: [
      'blog-commercial-rent-receipts-guide',
      'blog-how-to-write-a-rent-receipt',
      'blog-landlord-rental-payment-records',
      'blog-what-information-rent-receipt-include',
    ],
    sources: [
      { label: 'GOV.UK — VAT Records and Invoices Overview', url: 'https://www.gov.uk/vat-record-keeping/vat-invoices', jurisdiction: 'United Kingdom' },
      { label: 'IRS — Small Business Recordkeeping Basics', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep', jurisdiction: 'United States' },
    ],
  },
  {
    id: 'blog-what-information-rent-receipt-include',
    filename: 'what-information-rent-receipt-include.html',
    title: 'What Information Should a Rent Receipt Include?',
    metaTitle: 'What Information Should a Rent Receipt Include? (Checklist)',
    metaDescription:
      'Complete checklist of required and optional fields on a rent receipt — names, address, period, amount, payment method, balance due, and jurisdiction-specific additions.',
    excerpt:
      'Use this practical field-by-field checklist to make sure every rent receipt contains the facts needed to prevent billing disputes and satisfy record-keeping standards.',
    category: 'Templates & Guides',
    primaryKeyword: 'what information should a rent receipt include',
    secondaryKeywords: ['rent receipt checklist', 'rent receipt requirements', 'mandatory fields rent receipt'],
    searchIntent: 'Informational',
    audience: 'Landlords, tenants, and property managers',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Every core field in this checklist is built into our free browser-based generator.',
    intro: [
      'Missing just one field on a rent receipt—such as the rental period covered or the payment method—can turn a simple confirmation into a headache months later during a deposit dispute, accounting review, or lease renewal.',
      'Below is a complete breakdown separating essential core fields, helpful optional fields, and country-specific additions that only apply in certain jurisdictions.',
    ],
    sections: [
      {
        id: 'core-fields',
        heading: 'Core Fields for Nearly Every Rent Receipt',
        paragraphs: [
          'Even where local law does not dictate a rigid template, including these 9 fields produces a clear, unambiguous record:',
        ],
        table: {
          headers: ['Field', 'Why It Matters'],
          rows: [
            ['Receipt Number', 'Prevents duplicate records and links the receipt to your ledger'],
            ['Date Payment Was Received', 'Establishes timeliness (on-time vs. late)'],
            ['Tenant Full Name', 'Identifies who made or is credited with the payment'],
            ['Landlord / Agent Name', 'Confirms the authorized payee receiving rent'],
            ['Rental Property Address', 'Pinpoints the exact unit or premises (helpful for multi-unit owners)'],
            ['Amount Paid (Figures & Words)', 'Reduces transcription errors or tampering'],
            ['Rental Period Covered', 'Separates May rent from June rent or arrears'],
            ['Payment Method & Reference', 'Links cash, check, ACH, SEPA, Interac, or wire records'],
            ['Signature / Acknowledgment', 'Shows the payee verified receipt of funds'],
          ],
        },
      },
      {
        id: 'optional-fields',
        heading: 'Optional Fields That Improve Clarity',
        paragraphs: ['Add these fields whenever payments are partial, shared, or include extra charges:'],
        bullets: [
          'Remaining balance due for the billing period (crucial for partial payments).',
          'Itemized breakdown separating base rent from parking, storage, utilities, or pet fees.',
          'Payment date vs. clearing date when receiving personal checks.',
          'Landlord contact email or phone number for quick follow-up questions.',
          'Reference to the underlying invoice number or lease ID.',
        ],
      },
      {
        id: 'jurisdiction-specific',
        heading: 'Jurisdiction-Specific Fields (Only Add When Applicable)',
        paragraphs: [
          'Do not clutter receipts with irrelevant tax fields from other countries. Include regional identifiers only where your local rules actually call for them:',
        ],
        bullets: [
          'India (HRA claims): Landlord PAN is generally required by employers when annual rent exceeds ₹1,00,000, and revenue stamp rules apply to qualifying cash receipts under the Indian Stamp Act.',
          'France (Quittance de loyer): Typically distinguishes pure rent (loyer) from recoverable service charges (charges).',
          'Commercial leases worldwide: May require business registration numbers or VAT/GST identifiers if tax is charged on rent.',
          'States/provinces with statutory forms: Check local tenancy authority templates (for example, Ontario Regulation 516/06 or New York Real Property Law § 235-e).',
        ],
      },
    ],
    commonMistakes: [
      'Listing only a first name or nickname instead of the legal name on the lease.',
      'Leaving off the apartment or unit number in a multi-unit building.',
      'Forgetting to specify the currency symbol when landlord and tenant operate across borders.',
    ],
    faqs: [
      {
        question: 'Does a landlord have to put their home address on a rent receipt?',
        answer:
          'Not always. A registered business address, PO Box, or authorized property manager’s address is often sufficient, though some jurisdictions specify notice address rules in the lease or tenancy act. Check your local law.',
      },
      {
        question: 'Should a tenant’s government ID or SSN appear on a routine rent receipt?',
        answer:
          'No. Avoid putting sensitive identifiers like Social Security Numbers or passport numbers on routine monthly rent receipts, as receipts are often emailed or printed and stored in shared folders.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-free-rent-receipt-template',
      'blog-partial-rent-payment-receipt',
      'blog-commercial-rent-receipts-guide',
    ],
    sources: [
      { label: 'Ontario Residential Tenancies Act, 2006 (s. 109) & Regulations', url: 'https://www.ontario.ca/laws/statute/06r17', jurisdiction: 'Ontario, Canada' },
      { label: 'New York Real Property Law § 235-e', url: 'https://www.nysenate.gov/legislation/laws/RPP/235-E', jurisdiction: 'New York, US' },
    ],
  },
  {
    id: 'blog-how-to-create-monthly-rent-receipts',
    filename: 'how-to-create-monthly-rent-receipts.html',
    title: 'How to Create Monthly Rent Receipts',
    metaTitle: 'How to Create Monthly Rent Receipts (Single & 12-Month Batch Guide)',
    metaDescription:
      'Learn how to create consistent monthly rent receipts, set up sequential numbering, handle mid-month move-ins, and export a 12-month PDF packet cleanly.',
    excerpt:
      'Set up a repeatable monthly rent receipt routine with sequential numbering, consistent file naming, and guidance for pro-rated move-in months or batch exports.',
    category: 'Payments & Records',
    primaryKeyword: 'monthly rent receipt',
    secondaryKeywords: ['generate multiple rent receipts', '12 month rent receipt', 'pro-rated rent receipt'],
    searchIntent: 'Informational',
    audience: 'Landlords, tenants, and property managers',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Generate Multiple Rent Receipts',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Switch to Multi-Month mode in our generator to compile up to 12 sequentially numbered monthly receipts into a single PDF.',
    intro: [
      'Creating monthly rent receipts one by one takes only a couple of minutes — until you manage multiple units or need to prepare an organized year-end packet. A simple numbering convention and monthly checklist keep your records clean and searchable without paid property-management software.',
    ],
    sections: [
      {
        id: 'numbering',
        heading: 'Use a Consistent Sequential Numbering System',
        paragraphs: [
          'Good receipt numbers make it obvious when a month is missing or duplicated. Choose one format and stick with it across the entire lease:',
        ],
        bullets: [
          'Single-unit rental: RR-2026-001 through RR-2026-012 (Year + sequential month number).',
          'Multi-unit landlord: U3B-2026-01 (Unit code + Year + payment sequence).',
          'Partial or supplemental payments: RR-2026-005A and RR-2026-005B so both relate clearly to May 2026.',
        ],
      },
      {
        id: 'batch-steps',
        heading: 'How to Generate a Multi-Month Batch Packet',
        paragraphs: [
          'When compiling receipts for an already-paid quarter or full year, follow these steps carefully so every date and amount matches actual payments:',
        ],
        steps: [
          'Cross-check your bank statement or cash ledger first so every month included in the batch reflects a genuine received payment.',
          'Open the rent receipt generator and switch from Single Month to Multi-Month mode.',
          'Enter the tenant, landlord, property address, currency, and prefix for sequential receipt numbering.',
          'Select the exact start and end months (for example, January 2026 to December 2026, or a regional fiscal year).',
          'Verify payment mode and adjust any month where rent increased or differed from the baseline amount separately.',
          'Export the combined PDF and archive a read-only copy in your yearly rental folder.',
        ],
        callout: {
          title: 'Accuracy Reminder',
          body: 'Only generate receipts for months where payment was genuinely made and received. If rent increased mid-year or a tenant paid late in one month, generate separate receipts for those periods so dates and totals stay accurate.',
          tone: 'warning',
        },
      },
      {
        id: 'prorated',
        heading: 'Handling Pro-Rated First or Final Months',
        paragraphs: [
          'If a tenant moves in on the 15th of the month, clearly show the exact occupancy dates covered rather than labeling it a full month:',
        ],
        bullets: [
          'Rental period: June 15, 2026 to June 30, 2026 (16 days).',
          'Calculation note: Example — $1,800 ÷ 30 days × 16 days = $960.00 (confirm your lease’s pro-ration formula).',
          'Label it clearly as "Pro-rated rent — initial partial month."',
        ],
      },
    ],
    commonMistakes: [
      'Using batch generation when monthly rent amounts changed mid-year without issuing an adjusted receipt.',
      'Dating every receipt in a batch on the same date without reflecting actual payment dates.',
      'Forgetting to add the unit number when issuing monthly batches for multiple tenants.',
    ],
    faqs: [
      {
        question: 'Can I generate 12 monthly rent receipts in one PDF?',
        answer:
          'Yes. Switch to Multi-Month mode in RentReceipt.online to compile sequential monthly receipts into a single printable PDF directly in your browser.',
      },
      {
        question: 'Should a landlord issue monthly receipts automatically or only on request?',
        answer:
          'That depends on local tenancy law and your payment method. Some jurisdictions require a receipt automatically for cash payments and upon request for electronic payments. Sending a quick monthly PDF proactively often prevents misunderstandings.',
      },
    ],
    relatedIds: [
      'blog-annual-rent-payment-statement',
      'blog-free-rent-receipt-template',
      'blog-landlord-rental-payment-records',
      'blog-tenant-rent-receipt-record-keeping',
    ],
    sources: [
      { label: 'IRS — Recordkeeping for Rental Property Owners (Publication 527)', url: 'https://www.irs.gov/publications/p527', jurisdiction: 'United States' },
    ],
  },
  {
    id: 'blog-security-deposit-receipt-guide',
    filename: 'security-deposit-receipt-guide.html',
    title: 'Security Deposit Receipt: Template and Explanation',
    metaTitle: 'Security Deposit Receipt: Template, Examples & Return Checklist',
    metaDescription:
      'Why a security deposit receipt must stay separate from regular rent receipts, what details to record, sample wording, and deposit-protection considerations.',
    excerpt:
      'Never bundle a refundable security deposit inside a regular rent receipt. Learn what to document, review a copy-ready template, and avoid move-out disputes.',
    category: 'Payments & Records',
    primaryKeyword: 'security deposit receipt',
    secondaryKeywords: ['rental deposit receipt', 'security deposit receipt template', 'damage deposit receipt'],
    searchIntent: 'Informational',
    audience: 'Landlords, property managers, and incoming tenants',
    readTime: '7 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Keep regular monthly rent receipts cleanly separated from your refundable security deposit documentation.',
    intro: [
      'A security deposit (also called a damage deposit, bond, or tenancy deposit) is money held to cover potential unpaid rent or physical damage beyond normal wear and tear. Because it is typically refundable and often subject to strict holding and return rules, it should ALWAYS have its own dedicated receipt separate from first month’s rent.',
    ],
    sections: [
      {
        id: 'why-separate',
        heading: 'Why Security Deposits Need a Separate Receipt',
        paragraphs: [
          'Combining a deposit with first month’s rent on one receipt creates confusion at move-out and can skew income reporting:',
        ],
        bullets: [
          'Accounting clarity: Refundable deposits are generally tracked as a liability/holding balance, not regular rental income, until legally retained.',
          'Statutory timelines: Many jurisdictions mandate separate notice, interest, or deposit-protection registration within a fixed window (for example, 30 days in England for qualifying Assured Shorthold Tenancies).',
          'Dispute prevention: At move-out, tenants and landlords can point directly to the exact deposit amount paid on day one.',
        ],
      },
      {
        id: 'deposit-sample',
        heading: 'Security Deposit Receipt Template (Example)',
        paragraphs: ['Adapt the fields below to match your local tenancy legislation and lease terms:'],
        sampleReceipt: {
          title: 'SECURITY DEPOSIT RECEIPT (Example)',
          lines: [
            { label: 'Receipt Number', value: 'DEP-2026-001' },
            { label: 'Date Received', value: 'March 28, 2026' },
            { label: 'Tenant Name(s)', value: 'Samira Patel & Alex Rivera' },
            { label: 'Landlord / Holding Party', value: 'Harborview Rentals Ltd.' },
            { label: 'Property Address', value: '88 Oak Avenue, Unit 2A' },
            { label: 'Deposit Amount', value: '$1,500.00 (One Thousand Five Hundred Dollars)' },
            { label: 'Payment Method & Ref', value: 'Cashier’s Check #440192' },
            { label: 'Deposit Type', value: 'Refundable Tenancy Security Deposit (NOT Rent)' },
            { label: 'Holding Account / Scheme Ref', value: '[Insert bank/escrow or scheme ID if required locally]' },
            { label: 'Signature', value: 'Authorized Agent, Harborview Rentals Ltd.' },
          ],
          note: 'Some jurisdictions require additional written prescribed information, escrow account disclosures, or move-in condition reports. Check your local housing authority.',
        },
      },
      {
        id: 'move-in-pairing',
        heading: 'Pair Your Deposit Receipt with a Move-In Condition Report',
        paragraphs: [
          'A deposit receipt proves how much money was handed over; a move-in checklist and timestamped photos prove the condition of the unit when keys were exchanged. Store both together in the same folder along with the signed lease.',
        ],
      },
    ],
    commonMistakes: [
      'Writing "Move-in payment: $3,000" without breaking down how much is rent versus refundable deposit.',
      'Recording a refundable deposit as regular monthly rent in the landlord’s income ledger.',
      'Failing to issue deposit-scheme registration details where local law mandates it (such as England/Wales, Scotland, or Northern Ireland schemes).',
    ],
    faqs: [
      {
        question: 'Can a security deposit be counted as last month’s rent?',
        answer:
          'Only if the lease and local law permit it. In many leases, security deposits are strictly for damages or unpaid balances and cannot automatically replace final month’s rent without written agreement.',
      },
      {
        question: 'Should a pet deposit or key deposit also be itemized?',
        answer:
          'Yes. Itemizing refundable pet deposits, key deposits, and non-refundable fees separately (where permitted by local law) makes final accounting straightforward.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-what-information-rent-receipt-include',
      'blog-rent-receipts-for-roommates',
      'blog-tenant-rent-receipt-record-keeping',
    ],
    sources: [
      { label: 'GOV.UK — Tenancy Deposit Protection (England)', url: 'https://www.gov.uk/tenancy-deposit-protection', jurisdiction: 'England, UK' },
      { label: 'GOV.SCOT — Tenancy Deposit Schemes (Scotland)', url: 'https://www.mygov.scot/tenancy-deposits-landlords', jurisdiction: 'Scotland, UK' },
    ],
  },
  {
    id: 'blog-rent-receipt-for-cash-payments',
    filename: 'rent-receipt-for-cash-payments.html',
    title: 'How to Create a Rent Receipt for Cash Payments',
    metaTitle: 'How to Create a Rent Receipt for Cash Payments (Best Practices)',
    metaDescription:
      'Protect both landlord and tenant when paying rent in cash. Learn required receipt details, immediate handoff steps, and jurisdiction-specific cash receipt rules.',
    excerpt:
      'Cash leaves no automatic bank trail — making a signed, dated receipt essential. Follow this checklist for safe, verifiable cash rent documentation.',
    category: 'Payments & Records',
    primaryKeyword: 'rent receipt for cash payments',
    secondaryKeywords: ['cash rent receipt', 'cash payment rent slip', 'proof of cash rent'],
    searchIntent: 'Informational',
    audience: 'Tenants paying cash and landlords accepting cash',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Prepare a clean receipt PDF ahead of your cash handoff, print two copies, and have both signed on the spot.',
    intro: [
      'Unlike bank transfers, checks, or card payments, cash produces no independent electronic trail. If a disagreement ever arises over whether rent was paid—or how much was handed over—the written cash rent receipt is often the single most important piece of evidence for both landlord and tenant.',
      'Many jurisdictions also enforce stricter statutory rules specifically for cash rent payments, requiring landlords to issue an immediate written receipt even when they do not have to for electronic transfers.',
    ],
    sections: [
      {
        id: 'handoff-protocol',
        heading: 'Safe Step-by-Step Cash Rent Handoff',
        paragraphs: ['Never hand over cash rent without executing the receipt in the same moment:'],
        steps: [
          'Pre-print two identical copies of the receipt (or use a carbonless duplicate receipt book).',
          'Count the cash together in plain view before either party signs.',
          'Write the exact amount received in both figures and words — if a partial amount is paid, explicitly write the balance still owed.',
          'Record the exact payment date, rental period covered, and mark the payment method as "Cash."',
          'Both landlord/agent (mandatory) and tenant (recommended) sign and date both copies.',
          'Keep one signed copy with the tenant immediately; the landlord files the matching copy and records the cash deposit in their bank ledger.',
        ],
      },
      {
        id: 'regional-notes',
        heading: 'Examples of Cash Receipt Rules by Jurisdiction',
        paragraphs: [
          'Cash rent receipt requirements vary widely by state, province, or country. Always verify your own local law — here are illustrative examples:',
        ],
        bullets: [
          'New York, US (RPL § 235-e): Landlords must provide a written receipt immediately for cash rent payments.',
          'British Columbia, Canada (RTA s. 26(2)): Landlords must provide a written receipt for rent paid in cash.',
          'India (Indian Stamp Act, 1899): Cash receipts exceeding ₹5,000 require a ₹1 revenue stamp affixed and signed across by the payee.',
          'Weekly tenancies in England & Wales: Historically covered by rent-book requirements under the Landlord and Tenant Act 1985 s. 4 (note Wales now uses occupation contracts).',
        ],
      },
      {
        id: 'cash-sample',
        heading: 'Cash Rent Receipt Example',
        paragraphs: ['Make sure "Cash" and any remaining balance are unmistakable:'],
        sampleReceipt: {
          title: 'CASH RENT RECEIPT (Example)',
          lines: [
            { label: 'Receipt Number', value: 'RR-2026-CASH-007' },
            { label: 'Date & Time Received', value: 'July 2, 2026' },
            { label: 'Received From', value: 'Devon Brooks' },
            { label: 'Received By', value: 'Chris Alvarez (Landlord)' },
            { label: 'Property Address', value: '45 Cedar Lane, Unit 1' },
            { label: 'Rental Period', value: 'July 1, 2026 – July 31, 2026' },
            { label: 'Amount Paid', value: '$1,200.00 (One Thousand Two Hundred Dollars)' },
            { label: 'Payment Method', value: 'CASH (Counted and verified in person)' },
            { label: 'Remaining Balance', value: '$0.00 (Paid in Full)' },
            { label: 'Signatures', value: 'Landlord: ____________  Tenant: ____________' },
          ],
        },
      },
    ],
    commonMistakes: [
      'Handing cash to a roommate, building cleaner, or unauthorized person without written proof they are authorized to collect rent.',
      'Accepting a verbal promise that "I’ll text you a receipt later."',
      'Leaving the dollar/currency amount in blank lines or failing to write out the words.',
      'Paying cash without photographing or scanning your signed paper copy immediately.',
    ],
    faqs: [
      {
        question: 'Can a tenant refuse to pay cash if the landlord will not give a receipt?',
        answer:
          'Remedies depend on local tenancy law. If cash is disputed or a landlord refuses a receipt, document the request in writing and consider using a traceable payment method (such as a bank transfer, check, or money order) permitted under your lease. Contact your local tenant advisory office for legal guidance.',
      },
      {
        question: 'Does a text message saying "Got the cash" work as a receipt?',
        answer:
          'A casual text is better than nothing, but it often omits the amount, rental period, property address, and remaining balance. A signed written or PDF receipt is far clearer and less prone to misunderstanding.',
      },
    ],
    relatedIds: [
      'blog-digital-vs-paper-rent-receipts',
      'blog-how-to-write-a-rent-receipt',
      'blog-partial-rent-payment-receipt',
      'blog-tenant-rent-receipt-record-keeping',
    ],
    sources: [
      { label: 'New York Real Property Law § 235-e', url: 'https://www.nysenate.gov/legislation/laws/RPP/235-E', jurisdiction: 'New York, US' },
      { label: 'British Columbia Residential Tenancy Act, s. 26', url: 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/02078_01', jurisdiction: 'BC, Canada' },
    ],
  },
  {
    id: 'blog-partial-rent-payment-receipt',
    filename: 'partial-rent-payment-receipt.html',
    title: 'How to Create a Receipt for Partial Rent Payments',
    metaTitle: 'Partial Rent Payment Receipt: Template, Balance Tracking & Guide',
    metaDescription:
      'How to document partial rent payments accurately so both landlord and tenant agree on the amount paid, remaining balance, and payment schedule.',
    excerpt:
      'Avoid confusion when rent is paid in two installments. Learn how to itemize partial payments, show remaining balances, and link split receipts together.',
    category: 'Payments & Records',
    primaryKeyword: 'partial rent payment receipt',
    secondaryKeywords: ['partial rent receipt', 'installment rent receipt', 'split rent payment proof'],
    searchIntent: 'Informational',
    audience: 'Landlords, property managers, and tenants',
    readTime: '6 min read',
    lastReviewed: 'December 2026',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Generate clear, numbered receipts for each installment so your payment ledger always reconciles to the cent.',
    intro: [
      'When a tenant pays rent in two or more installments—whether because of a temporary cash-flow gap, an agreed payment plan, or a bank transfer daily limit—issuing a vague receipt can accidentally make it look like the full month was settled.',
      'A properly worded partial rent receipt confirms the exact sum received today, states the total rent due for the period, and clearly documents the unpaid balance remaining.',
    ],
    sections: [
      {
        id: 'essential-math',
        heading: 'The 3 Numbers Every Partial Payment Receipt Must Show',
        paragraphs: [
          'Every installment receipt should display a transparent arithmetic summary so neither party loses track:',
        ],
        bullets: [
          'Total rent due for the rental period (for example, $2,000.00).',
          'Amount paid on this receipt (for example, $1,200.00), plus any prior payments already credited for the same period.',
          'Remaining balance still owed for that period (for example, $800.00).',
        ],
      },
      {
        id: 'partial-sample',
        heading: 'Partial Payment Receipt Example (Installment 1 of 2)',
        paragraphs: ['Use linked receipt numbers like RR-2026-008A and RR-2026-008B to keep the month grouped:'],
        sampleReceipt: {
          title: 'PARTIAL RENT PAYMENT RECEIPT (Example)',
          lines: [
            { label: 'Receipt Number', value: 'RR-2026-008A (Installment 1 of 2)' },
            { label: 'Date Received', value: 'August 1, 2026' },
            { label: 'Received From', value: 'Taylor Morgan' },
            { label: 'Property Address', value: '101 Pine Court, Apt 5' },
            { label: 'Rental Period', value: 'August 1, 2026 – August 31, 2026' },
            { label: 'Total Monthly Rent Due', value: '$2,000.00' },
            { label: 'Amount Paid Today', value: '$1,200.00 (One Thousand Two Hundred Dollars)' },
            { label: 'Payment Status', value: 'PARTIAL PAYMENT — NOT PAID IN FULL' },
            { label: 'Remaining Balance Due', value: '$800.00' },
            { label: 'Payment Method & Ref', value: 'Bank Transfer (Ref: TR-55210)' },
          ],
          note: 'Legal note: In some jurisdictions, accepting a partial payment can affect pending late-payment or eviction notices. Consult local landlord-tenant law or a qualified attorney before accepting partial payment during an active dispute.',
        },
      },
      {
        id: 'final-installment',
        heading: 'Closing Out the Month with the Second Receipt',
        paragraphs: [
          'When the remaining $800 arrives on August 12, issue receipt RR-2026-008B noting "Prior payment credited: $1,200.00 (RR-2026-008A), Paid today: $800.00, Remaining balance: $0.00 — Paid in Full." Never overwrite or delete the first partial receipt.',
        ],
      },
    ],
    commonMistakes: [
      'Marking a partial payment receipt as "Rent for August" without stating the remaining balance.',
      'Deleting the first partial receipt once the tenant finishes paying the month.',
      'Applying a partial payment silently to an older month without specifying which period it covers.',
    ],
    faqs: [
      {
        question: 'Does accepting a partial rent payment waive the rest of the rent?',
        answer:
          'Generally, simply documenting a partial payment with a clear remaining balance preserves record of what is still owed. However, how partial payment affects termination notices or statutory rights varies by jurisdiction — verify local law if an active dispute exists.',
      },
      {
        question: 'What if a tenant pays across two different cards or bank accounts?',
        answer:
          'Issue one receipt per transaction (or list each transaction reference separately) so every bank debit matches cleanly during reconciliation.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-rent-receipt-for-cash-payments',
      'blog-correct-an-incorrect-rent-receipt',
      'blog-landlord-rental-payment-records',
    ],
    sources: [
      { label: 'IRS — Rental Income and Expenses (Publication 527)', url: 'https://www.irs.gov/publications/p527', jurisdiction: 'United States' },
    ],
  },
];
