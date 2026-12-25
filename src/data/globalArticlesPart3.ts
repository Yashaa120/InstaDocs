import { GlobalArticle } from './globalArticleTypes';

export const GLOBAL_ARTICLES_PART_3: GlobalArticle[] = [
  {
    id: 'blog-prorated-rent-receipt',
    filename: 'prorated-rent-receipt-guide.html',
    title: 'How to Calculate & Write a Prorated Rent Receipt (With Clear Examples)',
    metaTitle: 'Prorated Rent Receipt Guide: Formula, Examples & Template | RentReceipt.online',
    metaDescription:
      'Moving in or out mid-month? Learn the three standard prorated rent formulas, see worked examples in USD/GBP/EUR, and format a clear prorated rent receipt PDF.',
    excerpt:
      'Moving in on the 12th or out on the 19th? Learn the exact prorated rent calculation methods, worked examples, and how to write a receipt that prevents move-in disputes.',
    category: 'Templates & Guides',
    primaryKeyword: 'prorated rent receipt',
    secondaryKeywords: ['how to calculate prorated rent', 'partial month rent receipt', 'mid-month move in rent receipt'],
    searchIntent: 'Informational',
    audience: 'Landlords, property managers, and tenants moving mid-month',
    readTime: '7 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Enter your calculated prorated amount, specify the exact occupancy dates, and export a clean PDF receipt in seconds.',
    intro: [
      'Not every lease begins on the 1st of the month. When a tenant moves in on the 15th—or moves out partway through their final month—both sides need an accurate prorated rent amount and a written receipt showing the exact days covered.',
      'Prorated rent misunderstandings are among the most common first-month disputes because landlords sometimes divide monthly rent by 30, while tenants expect the actual calendar days in the month (28, 29, 30, or 31). Putting the formula and exact date range right on the receipt eliminates confusion.',
    ],
    sections: [
      {
        id: 'three-formulas',
        heading: 'The 3 Standard Ways to Calculate Prorated Rent',
        paragraphs: [
          'Always check your lease first—if the lease specifies a calculation method, follow it. When the lease is silent, landlords typically use one of three transparent methods:',
        ],
        table: {
          headers: ['Method', 'Daily Rate Formula', 'When Commonly Used', 'Example ($1,800/mo, 31-day month)'],
          rows: [
            ['Actual days in month', 'Monthly rent ÷ 28, 29, 30, or 31', 'Most fair for single-month move-ins', '$1,800 ÷ 31 = $58.06/day'],
            ['30-day banker month', 'Monthly rent ÷ 30', 'Common in lease clauses and property software', '$1,800 ÷ 30 = $60.00/day'],
            ['Annualized daily rate', '(Monthly rent × 12) ÷ 365', 'Consistent year-round daily rate', '$21,600 ÷ 365 = $59.18/day'],
          ],
        },
        callout: {
          title: 'Always agree before paying',
          body: 'Count whether the move-in date itself is included (usually yes: moving in on the 15th of a 30-day month typically means 16 billable days—the 15th through the 30th inclusive).',
          tone: 'tip',
        },
      },
      {
        id: 'worked-example',
        heading: 'Worked Example: Moving In Mid-Month',
        paragraphs: [
          'Suppose monthly rent is $1,800, the month has 30 days, and the tenant receives keys on April 16. Counting April 16 through April 30 gives 15 billable days (30 − 16 + 1 = 15).',
        ],
        steps: [
          'Find the daily rate: $1,800 ÷ 30 days = $60.00 per day.',
          'Multiply by occupied days: $60.00 × 15 days = $900.00 prorated rent.',
          'Keep any security deposit on a separate line item or separate receipt—never lump refundable deposits into prorated rent.',
          'State both the exact date range (April 16–April 30) and the daily rate note on the receipt.',
        ],
      },
      {
        id: 'sample-prorated',
        heading: 'Sample Prorated Rent Receipt',
        paragraphs: [
          'Notice how clearly the sample below separates the prorated period from a normal full calendar month so neither party double-bills later:',
        ],
        sampleReceipt: {
          title: 'Prorated Rent Payment Receipt',
          lines: [
            { label: 'Receipt Number', value: 'RR-2026-0416' },
            { label: 'Payment Date', value: 'April 16, 2026' },
            { label: 'Tenant Name', value: 'Maya Lin' },
            { label: 'Landlord / Manager', value: 'Oakridge Rentals LLC' },
            { label: 'Property Address', value: '214 Pine St, Apt 3C, Seattle, WA 98101' },
            { label: 'Coverage Period', value: 'April 16, 2026 – April 30, 2026 (15 days prorated)' },
            { label: 'Calculation Basis', value: '$1,800 ÷ 30 days × 15 days' },
            { label: 'Amount Paid', value: '$900.00 USD (Paid in Full for Period)' },
            { label: 'Payment Method', value: 'ACH Transfer (Ref: ACH-502914)' },
            { label: 'Security Deposit', value: 'Documented separately on Receipt SD-2026-001' },
          ],
          note: 'Illustrative example only. Verify local move-in rules and lease terms.',
        },
      },
    ],
    commonMistakes: [
      'Forgetting the "+1" inclusive day count (counting April 16 to April 30 as 14 days instead of 15).',
      'Combining prorated rent and a refundable security deposit into one unlabeled total.',
      'Listing "April 2026" on the receipt instead of the exact prorated date range.',
      'Rounding the daily rate prematurely in a way that adds unexpected dollars.',
    ],
    faqs: [
      {
        question: 'Is prorated rent paid at move-in or the following month?',
        answer: 'Most leases charge prorated rent before move-in (alongside any required deposit), then switch to full monthly rent on the 1st of the next month. Some landlords charge a full month up front and apply the prorated amount to month two—check your signed lease.',
      },
      {
        question: 'Does the tenant owe prorated rent if they move out early?',
        answer: 'If a move-out date is properly agreed in writing or allowed by the lease/local law (for example, a valid notice period ending mid-month), prorated rent may apply. If breaking a lease early without agreement, lease terms and local mitigation rules govern.',
      },
      {
        question: 'Should I use a separate receipt for the security deposit?',
        answer: 'Yes. Keeping refundable deposits separate from prorated rent makes move-out accounting, deposit protection compliance, and tax reporting much cleaner.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-security-deposit-receipt-guide',
      'blog-partial-rent-payment-receipt',
    ],
    sources: [
      { label: 'WA RCW 59.18.063 — Written Rent Receipts', url: 'https://app.leg.wa.gov/rcw/default.aspx?cite=59.18.063', jurisdiction: 'US – WA' },
      { label: 'IRS Publication 527 — Residential Rental Property', url: 'https://www.irs.gov/publications/p527', jurisdiction: 'US – Federal' },
    ],
  },
  {
    id: 'blog-rent-receipt-late-fee',
    filename: 'rent-receipt-with-late-fee.html',
    title: 'How to Document Late Fees on a Rent Receipt (Without Causing Disputes)',
    metaTitle: 'How to Put Late Fees on a Rent Receipt (Best Practices) | RentReceipt.online',
    metaDescription:
      'Learn how to itemize base rent, late fees, and remaining balances clearly on a rent receipt so landlords and tenants avoid accounting disputes and notice errors.',
    excerpt:
      'Mixing late fees into base rent creates messy ledgers and legal headaches. Learn how to itemize late fees cleanly on a rent receipt and track balances properly.',
    category: 'Payments & Records',
    primaryKeyword: 'rent receipt with late fee',
    secondaryKeywords: ['how to document late fee on rent receipt', 'late rent fee receipt format', 'itemized rent receipt'],
    searchIntent: 'Informational',
    audience: 'Landlords, property managers, and tenants paying after the due date',
    readTime: '6 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Generate a clean payment receipt and keep your rent, fees, and reference numbers clearly documented.',
    intro: [
      'When a rent payment arrives after the grace period and includes a contractual late fee, lumping everything into a single unlabeled figure ("Received: $1,575") creates problems later. Tax filings, housing agencies, and courts often ask how much was base rent versus ancillary fees.',
      'An itemized rent receipt solves that instantly—showing base rent, the specific late fee amount, the due date vs. payment date, and whether any balance remains unpaid.',
    ],
    sections: [
      {
        id: 'why-itemize',
        heading: 'Why Base Rent and Late Fees Must Be Separated',
        paragraphs: [
          'In many jurisdictions, landlords cannot treat unpaid late fees the exact same way as unpaid base rent when issuing notices, and some states/nations strictly cap or restrict late fees altogether.',
        ],
        bullets: [
          'Keeps tax and rental ledger categories accurate (base rent vs. fee income).',
          'Helps housing assistance programs or employers reimburse only eligible base rent.',
          'Prevents arguments over whether the tenant paid the full monthly rent or still owes part of it.',
          'Protects both sides if a tenancy later enters mediation or small-claims review.',
        ],
      },
      {
        id: 'sample-late-fee',
        heading: 'Example: Itemized Rent Receipt With Late Fee',
        paragraphs: [
          'Below is a clear structure showing the original due date, actual date paid, and each charge broken out:',
        ],
        sampleReceipt: {
          title: 'Rent & Late Fee Payment Receipt',
          lines: [
            { label: 'Receipt Number', value: 'RR-2026-0612' },
            { label: 'Original Rent Due Date', value: 'June 1, 2026 (Grace period ended June 5)' },
            { label: 'Actual Payment Date', value: 'June 10, 2026' },
            { label: 'Base Monthly Rent (June 2026)', value: '$1,500.00' },
            { label: 'Contractual Late Fee (Lease §4)', value: '$75.00' },
            { label: 'Total Received', value: '$1,575.00 USD' },
            { label: 'Payment Method & Ref', value: 'Zelle (Ref: ZL-993812)' },
            { label: 'Remaining Balance for June', value: '$0.00 (Paid in Full)' },
          ],
          note: 'Illustrative example. Confirm whether late fees are permitted and capped in your state, province, or nation.',
        },
        callout: {
          title: 'Check local fee caps before charging',
          body: 'Some jurisdictions strictly regulate late fees—for example, in England the Tenant Fees Act 2019 restricts default fees for late rent (after 14 days overdue, capped relative to Bank of England base rate). Check local law before adding any fee.',
          tone: 'warning',
        },
      },
      {
        id: 'waived-fees',
        heading: 'What If the Landlord Waives the Late Fee?',
        paragraphs: [
          'If a landlord grants a one-time courtesy waiver for a late fee, note it directly on the receipt (e.g., "Late fee waived by landlord — one-time courtesy; does not modify future lease due dates"). That avoids confusion about whether the fee is still hanging on the ledger.',
        ],
      },
    ],
    commonMistakes: [
      'Rolling unpaid late fees silently into next month’s base rent amount.',
      'Omitting the actual payment date (only writing the 1st of the month).',
      'Charging a flat fee that exceeds statutory caps or is missing from the written lease.',
      'Failing to state whether the remaining balance is $0 or still open.',
    ],
    faqs: [
      {
        question: 'Can a landlord add a late fee if it is not mentioned in the lease?',
        answer: 'Generally no—in most jurisdictions, late fees must be explicitly stated in the signed rental agreement and comply with local statutory limits before they can be charged.',
      },
      {
        question: 'What if the tenant pays base rent now and promises the late fee next week?',
        answer: 'Issue a receipt strictly for the base rent received today, mark "Base rent: Paid in full; Late fee ($X): Unpaid/Due [date]," and issue a separate receipt when the fee is paid.',
      },
    ],
    relatedIds: [
      'blog-partial-rent-payment-receipt',
      'blog-landlord-rental-payment-records',
      'blog-correct-an-incorrect-rent-receipt',
    ],
    sources: [
      { label: 'GOV.UK — Tenant Fees Act 2019 Guidance (England)', url: 'https://www.gov.uk/government/collections/tenant-fees-act', jurisdiction: 'UK – England' },
      { label: 'IRS Publication 527 — Rental Income & Expenses', url: 'https://www.irs.gov/publications/p527', jurisdiction: 'US – Federal' },
    ],
  },
  {
    id: 'blog-proof-of-rent-mortgage-visa',
    filename: 'proof-of-rent-for-mortgage-visa-loan.html',
    title: 'How to Use Rent Receipts as Proof of Rent for Mortgages, Visas & Loans',
    metaTitle: 'Proof of Rent Paid: Receipts for Mortgages, Visas & Applications | RentReceipt.online',
    metaDescription:
      'Applying for a mortgage, apartment, loan, or visa that asks for proof of rent history or residential address? Learn what underwriters actually check and how to package receipts cleanly.',
    excerpt:
      'Mortgage lenders, new landlords, and visa officers often want clean proof of on-time rent history. Here is how to combine rent receipts and bank statements into an approval-ready packet.',
    category: 'Tenants',
    primaryKeyword: 'proof of rent payment',
    secondaryKeywords: ['proof of rent for mortgage', 'rent receipts for visa address proof', 'rental payment history verification'],
    searchIntent: 'Informational',
    audience: 'Renters applying for a mortgage, new lease, personal loan, or visa',
    readTime: '7 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Generate Multiple Rent Receipts',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Export 6 or 12 consecutive monthly rent receipts into a single organized PDF packet ready to pair with your bank statements.',
    intro: [
      'A surprising number of major life applications ask you to prove that you paid rent consistently: first-time home mortgages, new apartment screenings, relocation reimbursements, and some immigration or residency applications verifying address history.',
      'In almost every case, a standalone receipt is strongest when it matches a third-party financial trail (bank statement, e-transfer confirmation, or cancelled check). Here is how to build a clean proof-of-rent packet that reviewers can verify fast.',
    ],
    sections: [
      {
        id: 'what-reviewers-check',
        heading: 'What Lenders, Landlords & Officials Actually Look For',
        paragraphs: [
          'Different reviewers have slightly different rules—never assume a self-created receipt replaces a bank statement if the reviewer explicitly requests bank statements or a landlord verification form.',
        ],
        table: {
          headers: ['Application Type', 'Commonly Requested Proof', 'How Rent Receipts Help'],
          rows: [
            ['Mortgage underwriting', '12 months cancelled checks, bank statements, or Verification of Rent (VOR)', 'Confirms address, landlord contact, monthly obligation, and payment dates'],
            ['New apartment application', 'Landlord reference + payment history', 'Summarizes consistent on-time payments when renting from a private owner'],
            ['Employer relocation / reimbursement', 'Itemized invoice or signed rent receipt', 'Provides exact period, currency, payee, and zero-balance confirmation'],
            ['Visa / residency address proof', 'Lease + utility bill / bank statements + receipts (varies by country)', 'Adds supporting continuity when utility bills are not in the tenant’s name'],
          ],
        },
      },
      {
        id: 'build-packet',
        heading: 'How to Build a Clean 12-Month Proof-of-Rent Packet',
        paragraphs: [
          'Reviewers reject messy bundles with mismatched names or missing months. Follow this quick 5-step checklist before submitting:',
        ],
        steps: [
          'Ensure the tenant’s full legal name matches your ID, bank account, and signed lease.',
          'Gather 6 to 12 consecutive monthly rent receipts (use sequential numbering like RR-2026-01 through RR-2026-12).',
          'Pair each receipt with matching bank debit lines or check images (redact unrelated personal purchases if permitted).',
          'Include a one-page annual rent payment summary table showing due date, date paid, amount, and transaction reference.',
          'Add your landlord’s signed contact details (phone/email) so an underwriter can perform a quick Verification of Rent if required.',
        ],
        callout: {
          title: 'Cash payments need extra caution',
          body: 'Underwriters often cannot verify cash rent without a documented ATM withdrawal pattern matching signed landlord receipts—sometimes cash rent is disallowed altogether for mortgage rent-history underwriting. Ask your lender before applying.',
          tone: 'warning',
        },
      },
    ],
    commonMistakes: [
      'Submitting receipts created retroactively without matching bank transfers or landlord signatures.',
      'Leaving gaps of 1–2 missing months in a 12-month verification window.',
      'Using nicknames on receipts that do not match the passport, driver’s license, or lease.',
      'Assuming every embassy or lender accepts rent receipts alone as primary ID/address proof.',
    ],
    faqs: [
      {
        question: 'Can a rent receipt replace a bank statement for a mortgage?',
        answer: 'Usually no. Mortgage lenders typically require bank statements, cancelled checks, or a direct Verification of Rent (VOR) from an institutional management company. Receipts work best as supporting documentation alongside bank records.',
      },
      {
        question: 'What if I paid my share of rent to a roommate instead of the landlord?',
        answer: 'Ask the primary tenant for signed roommate receipts and save matching Venmo/Zelle/e-Transfer records, plus a copy of the lease showing authorized occupancy.',
      },
    ],
    relatedIds: [
      'blog-annual-rent-payment-statement',
      'blog-tenant-rent-receipt-record-keeping',
      'blog-rent-receipts-for-roommates',
    ],
    sources: [
      { label: 'CFPB — Closing Disclosure & Mortgage Verification Resources', url: 'https://www.consumerfinance.gov/owning-a-home/', jurisdiction: 'US – Federal' },
      { label: 'GOV.UK — Proving Your Address / Right to Rent Context', url: 'https://www.gov.uk/prove-right-to-rent', jurisdiction: 'UK – England' },
    ],
  },
  {
    id: 'blog-sublease-rent-receipt',
    filename: 'sublease-rent-receipt-guide.html',
    title: 'Sublease Rent Receipts: How Subtenants & Primary Tenants Should Document Payments',
    metaTitle: 'Sublease Rent Receipt Guide (Templates & Checklist) | RentReceipt.online',
    metaDescription:
      'Subletting an apartment or room? Learn how to label sublease rent receipts properly, separate utilities and deposits, and protect both the primary tenant and subtenant.',
    excerpt:
      'Subletting adds a third party—landlord, primary tenant, and subtenant. Learn exactly how to document sublease rent, deposits, and utilities so nobody loses money or proof.',
    category: 'Tenants',
    primaryKeyword: 'sublease rent receipt',
    secondaryKeywords: ['sublet rent receipt template', 'subtenant proof of payment', 'room sublease receipt'],
    searchIntent: 'Informational',
    audience: 'Subtenants, college students, and primary tenants subletting a unit',
    readTime: '6 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Create a clearly labeled receipt noting both the subtenant (payer) and the sublandlord (primary tenant receiving payment).',
    intro: [
      'When you sublet an apartment—whether for a summer internship, a work relocation, or a short-term stay—the person collecting your rent is usually the primary tenant (the "sublandlord"), not the property owner. That extra layer makes clear written receipts even more important.',
      'Before sending money on any sublease, verify in writing that the property owner actually allows subletting under the master lease, then issue or request a dedicated sublease receipt for every payment.',
    ],
    sections: [
      {
        id: 'key-fields',
        heading: 'Extra Details Every Sublease Receipt Should Show',
        paragraphs: [
          'A standard rent receipt lists tenant and landlord. On a sublease, identify the exact roles so nobody mistakes the primary tenant for the deeded owner:',
        ],
        bullets: [
          'Label the payer as Subtenant and the recipient as Sublandlord / Primary Tenant.',
          'Reference the date of the signed sublease agreement (and landlord consent if applicable).',
          'Specify the exact room, unit, and address occupied.',
          'Separate base sublease rent from shared utilities (internet, electricity, gas) and any refundable deposit.',
          'Include a traceable electronic payment reference (never hand cash to a stranger for a sublet).',
        ],
      },
      {
        id: 'sample-sublease',
        heading: 'Sample Sublease Rent Receipt',
        paragraphs: [
          'Use this clear format for monthly or short-term sublets:',
        ],
        sampleReceipt: {
          title: 'Sublease Rent Payment Receipt',
          lines: [
            { label: 'Receipt Number', value: 'SUB-2026-0701' },
            { label: 'Subtenant (Paid By)', value: 'Noah Patel' },
            { label: 'Sublandlord (Received By)', value: 'Hannah Brooks (Primary Tenant)' },
            { label: 'Subleased Premises', value: 'Private Bedroom B, 88 College Ave, Apt 2, Toronto, ON' },
            { label: 'Sublease Reference', value: 'Written Sublease dated June 20, 2026 (Owner consent attached)' },
            { label: 'Coverage Period', value: 'July 1, 2026 – July 31, 2026' },
            { label: 'Sublease Rent', value: '$950.00 CAD' },
            { label: 'Utilities Contribution', value: '$65.00 CAD (flat share per sublease)' },
            { label: 'Total Paid', value: '$1,015.00 CAD via Interac e-Transfer' },
          ],
          note: 'Illustrative example only. Check whether subletting requires landlord permission under local tenancy law.',
        },
      },
    ],
    commonMistakes: [
      'Paying a sublease deposit in cash or wire transfer before seeing the apartment and verifying landlord permission.',
      'Listing the property owner’s name on the receipt when the primary tenant actually received the funds.',
      'Skipping a separate receipt for furniture/key deposits.',
      'Forgetting to clarify whether utilities are included or billed separately.',
    ],
    faqs: [
      {
        question: 'Can a subtenant ask the primary tenant for a rent receipt?',
        answer: 'Yes—and you should. A signed receipt plus electronic transfer confirmation protects you if there is ever a dispute about whether you paid rent or a deposit.',
      },
      {
        question: 'Does a sublease receipt prove the master landlord was paid?',
        answer: 'No. It proves the subtenant paid the primary tenant. If local law allows, verify that the master landlord consents to the sublease and has the primary tenant’s account current.',
      },
    ],
    relatedIds: [
      'blog-rent-receipts-for-roommates',
      'blog-rental-scam-warning-signs',
      'blog-security-deposit-receipt-guide',
    ],
    sources: [
      { label: 'Ontario RTA 2006 — Assigning & Subletting Context', url: 'https://www.ontario.ca/laws/statute/06r17', jurisdiction: 'Canada – ON' },
      { label: 'NYC / NY Real Property Law — Subletting Overview', url: 'https://www.nysenate.gov/legislation/laws/RPP/226-B', jurisdiction: 'US – NY' },
    ],
  },
  {
    id: 'blog-australia-rent-receipt-guide',
    filename: 'australia-rent-receipt-guide.html',
    title: 'Australia Rent Receipt Guide: State & Territory Rules (NSW, VIC, QLD, WA)',
    metaTitle: 'Australia Rent Receipt Guide (AUD): NSW, VIC, QLD & WA Rules | RentReceipt.online',
    metaDescription:
      'Create printable AUD rent receipts for Australia and review separate residential tenancy guidance for New South Wales, Victoria, Queensland, and Western Australia plus ATO records.',
    excerpt:
      'In Australia, residential rent receipt rules are set by each state and territory—not one federal law. Here is a clear breakdown for NSW, VIC, QLD, WA, plus ATO rental recordkeeping.',
    category: 'Templates & Guides',
    primaryKeyword: 'australia rent receipt',
    secondaryKeywords: ['rent receipt australia aud', 'nsw rent receipt rules', 'victoria rent receipt requirements', 'qld rent receipt'],
    searchIntent: 'Informational',
    audience: 'Australian landlords, property managers, and tenants paying rent in AUD',
    readTime: '7 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Select AUD ($) in the generator to format clean Australian rent receipts locally in your browser.',
    intro: [
      'Residential tenancy law in Australia is managed by each state and territory government. While the Australian Taxation Office (ATO) sets nationwide rules for landlords reporting rental income and keeping records, the exact deadline and format for issuing a rent receipt to a tenant depends on whether the property is in NSW, Victoria, Queensland, WA, or another state/territory.',
      'This guide highlights the official state/territory agencies and the core fields commonly expected on an AUD rent receipt.',
    ],
    sections: [
      {
        id: 'state-overview',
        heading: 'State & Territory Rent Receipt Agencies (Verify Current Rules)',
        paragraphs: [
          'Always verify the current tenancy statute for your specific state or territory, especially after recent rental reforms across Australia:',
        ],
        table: {
          headers: ['State / Territory', 'Agency / Law', 'General Receipt Context (Check Official Page)'],
          rows: [
            ['New South Wales (NSW)', 'NSW Fair Trading (Residential Tenancies Act 2010)', 'Sets receipt requirements for rent paid in person/cash or by other methods upon request, including tenant name, property, amount, period, and date paid.'],
            ['Victoria (VIC)', 'Consumer Affairs Victoria (Residential Tenancies Act 1997)', 'Requires written receipts for in-person payments and records within defined timeframes for other payment methods.'],
            ['Queensland (QLD)', 'Residential Tenancies Authority (RTA)', 'Mandates rent payment records/receipts for cash and in-person payments, plus written rental payment records upon request.'],
            ['Western Australia (WA)', 'WA Department of Energy, Mines, Industry Regulation and Safety', 'Sets written receipt rules including name, amount, date received, premises, and period covered.'],
          ],
        },
      },
      {
        id: 'ato-records',
        heading: 'Federal Tax Records: ATO Recordkeeping for Landlords',
        paragraphs: [
          'Under Australian Taxation Office (ATO) guidance, landlords must keep complete records of rental income received and expenses claimed—generally for 5 years from the date you lodge your tax return. Clear digital rent receipts, property manager annual statements, and bank statements work together to substantiate rental income.',
        ],
      },
      {
        id: 'aud-fields',
        heading: 'Recommended Fields on an Australian Rent Receipt (AUD $)',
        paragraphs: [
          'Include these clear fields regardless of state or territory:',
        ],
        bullets: [
          'Receipt number and the exact date payment was received.',
          'Tenant’s full name and landlord or licensed managing agent name and contact details.',
          'Full rental property address including suburb, state, and postcode.',
          'Amount paid in AUD ($) and the exact rental period covered (e.g., 1 July 2026 – 14 July 2026 for fortnightly rent).',
          'Payment method (BPAY, PayID, bank transfer, direct debit, cheque, or cash).',
          'Clear note separating rent from any rental bond (bonds are lodged with the state/territory bond authority—never disguised as rent).',
        ],
      },
    ],
    commonMistakes: [
      'Assuming one state’s rules (like NSW) apply unchanged in Victoria, Queensland, or WA.',
      'Listing monthly periods on a receipt when rent is actually paid weekly or fortnightly.',
      'Mixing refundable rental bond payments into a regular rent receipt.',
    ],
    faqs: [
      {
        question: 'Does RentReceipt.online support Australian Dollars (AUD)?',
        answer: 'Yes. AUD ($) is one of the six supported currencies in our generator, along with USD, EUR, GBP, CAD, and INR.',
      },
      {
        question: 'Is a bond receipt the same as a rent receipt in Australia?',
        answer: 'No. Rental bonds are regulated separately and lodged with your state or territory bond authority (such as NSW Rental Bonds Online, VIC RTBA, or QLD RTA). Always document bonds separately.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-security-deposit-receipt-guide',
      'blog-landlord-rental-payment-records',
    ],
    sources: [
      { label: 'ATO — Rental Properties Guide & Recordkeeping', url: 'https://www.ato.gov.au/individuals-and-families/investments-and-assets/residential-rental-properties', jurisdiction: 'Australia – Federal' },
      { label: 'NSW Fair Trading — Paying Rent & Receipts', url: 'https://www.nsw.gov.au/housing-and-construction/renting-a-place-to-live', jurisdiction: 'Australia – NSW' },
      { label: 'Consumer Affairs Victoria — Rent Receipts & Records', url: 'https://www.consumer.vic.gov.au/housing/renting/rent-bond-bills-and-condition-reports/rent', jurisdiction: 'Australia – VIC' },
      { label: 'QLD Residential Tenancies Authority (RTA)', url: 'https://www.rta.qld.gov.au/', jurisdiction: 'Australia – QLD' },
    ],
  },
  {
    id: 'blog-ireland-rent-receipt-guide',
    filename: 'ireland-rent-receipt-guide.html',
    title: 'Ireland Rent Receipt & Rent Book Guide (RTB Rules & Records)',
    metaTitle: 'Ireland Rent Receipt & Rent Book Guide (EUR) | RentReceipt.online',
    metaDescription:
      'Renting or letting in Ireland? Learn how rent books and rent receipts work alongside Residential Tenancies Board (RTB) guidance and Revenue records in EUR.',
    excerpt:
      'A practical guide to rent receipts, rent books, RTB rules, and Revenue tax records for landlords and tenants across Ireland using EUR (€).',
    category: 'Templates & Guides',
    primaryKeyword: 'ireland rent receipt',
    secondaryKeywords: ['rent book ireland rtb', 'rent receipt eur ireland', 'irish landlord rent record'],
    searchIntent: 'Informational',
    audience: 'Landlords and tenants in Ireland paying or collecting rent in EUR (€)',
    readTime: '6 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Select EUR (€) to format clean printable rent receipts and payment records directly in your browser.',
    intro: [
      'In Ireland, private residential landlords have specific statutory obligations to keep clear records of rent payments—often through a written **rent book** or electronic equivalent—and tenants frequently need clean proof of rent for personal records, deposit disputes, and Revenue filings.',
      'This guide summarizes the key concepts and points you directly to official Irish government resources.',
    ],
    sections: [
      {
        id: 'rent-book-vs-receipt',
        heading: 'Rent Book vs. Individual Rent Receipts in Ireland',
        paragraphs: [
          'Under Irish Housing (Rent Books) Regulations (administered alongside the Residential Tenancies Board / Citizens Information guidance), landlords are generally required to provide a rent book—or written statement/receipts containing the required details—showing the property address, landlord and tenant names, rent amount, deposit paid, and each payment recorded.',
        ],
        bullets: [
          'Date of each rent payment and exact amount paid in EUR (€).',
          'Purpose of payment (monthly rent vs. security deposit vs. utility charge).',
          'Name and contact details of the landlord or authorized agent.',
          'Signature or written confirmation (or clear bank/electronic payment statement reference).',
          'Clear note of any arrears or balance remaining.',
        ],
      },
      {
        id: 'revenue-records',
        heading: 'Irish Tax Records (Revenue)',
        paragraphs: [
          'Landlords declaring rental income in Ireland must retain accurate books and records supporting income and allowable expenses (confirm retention periods on Revenue.ie—generally 6 years). Tenants claiming eligible reliefs such as the Rent Tax Credit should also keep their lease, RTB registration details if applicable, and proof of rent payments in case Revenue requests verification.',
        ],
        callout: {
          title: 'RTB registration is separate',
          body: 'A rent receipt does not replace mandatory Residential Tenancies Board (RTB) tenancy registration in Ireland. Verify current obligations directly on rtb.ie.',
          tone: 'info',
        },
      },
    ],
    commonMistakes: [
      'Paying cash without an entry in a rent book or a signed receipt.',
      'Forgetting to record the deposit separately on the initial statement.',
      'Confusing a rent receipt with official RTB registration or tax advice.',
    ],
    faqs: [
      {
        question: 'Can I generate EUR rent receipts for Ireland on this site?',
        answer: 'Yes. Select EUR (€) in the generator to format printable single or multi-month receipts in euros.',
      },
      {
        question: 'Should tenants keep digital copies of bank transfers as well?',
        answer: 'Yes. Bank statements paired with written receipts or a rent book give the strongest record if there is a dispute or Revenue check.',
      },
    ],
    relatedIds: [
      'blog-how-to-write-a-rent-receipt',
      'blog-digital-vs-paper-rent-receipts',
      'blog-tenant-rent-receipt-record-keeping',
    ],
    sources: [
      { label: 'Citizens Information — Rent Books (Ireland)', url: 'https://www.citizensinformation.ie/en/housing/renting-a-home/landlords-rights-and-obligations/rent-books/', jurisdiction: 'Ireland' },
      { label: 'Residential Tenancies Board (RTB)', url: 'https://www.rtb.ie/', jurisdiction: 'Ireland' },
      { label: 'Revenue.ie — Rent Tax Credit & Records', url: 'https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/land-and-property/rent-credit/index.aspx', jurisdiction: 'Ireland' },
    ],
  },
  {
    id: 'blog-rent-receipt-for-housing-assistance',
    filename: 'rent-receipt-for-housing-assistance.html',
    title: 'Rent Receipts for Housing Assistance, Subsidies & Employer Reimbursements',
    metaTitle: 'Rent Receipts for Housing Assistance & Reimbursements | RentReceipt.online',
    metaDescription:
      'Submitting proof of rent to a housing agency, student stipend office, charity, or employer? Learn how to format compliant, itemized split-payment rent receipts.',
    excerpt:
      'When part of your rent is paid by a housing subsidy, university grant, or employer allowance, standard receipts often get rejected. Here is how to format split-payer receipts cleanly.',
    category: 'Payments & Records',
    primaryKeyword: 'rent receipt for housing assistance',
    secondaryKeywords: ['split payment rent receipt', 'employer rent reimbursement receipt', 'housing subsidy proof of rent'],
    searchIntent: 'Informational',
    audience: 'Tenants receiving housing vouchers, student stipends, or employer housing allowances',
    readTime: '6 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Create clear, itemized rent payment receipts ready to attach to reimbursement or subsidy documentation.',
    intro: [
      'Third-party payers—including municipal housing assistance offices, emergency rental relief programs, university stipends, and corporate relocation teams—have stricter review checklists than ordinary private landlords. They usually require exact breakdowns showing total monthly rent, what the agency paid, and what the tenant paid out of pocket.',
    ],
    sections: [
      {
        id: 'agency-checklist',
        heading: 'What Third-Party Programs Typically Reject (and How to Fix It)',
        paragraphs: [
          'Most reimbursement delays happen because one small field is missing:',
        ],
        bullets: [
          'Missing exact billing dates (write "May 1, 2026 – May 31, 2026" instead of just "May").',
          'Mixing internet, parking, or pet fees into base rent when the program reimburses rent only.',
          'Failing to distinguish the tenant’s portion from the subsidy/agency portion.',
          'Omitting the landlord’s full legal name, business entity name, or contact details.',
          'Leaving out payment method, date received, or signature.',
        ],
      },
      {
        id: 'sample-split',
        heading: 'Sample Split-Payer Rent Receipt',
        paragraphs: [
          'If total rent is $1,600 and a housing program or employer pays $1,000 while the tenant pays $600, document both explicitly:',
        ],
        sampleReceipt: {
          title: 'Itemized Split-Payment Rent Receipt',
          lines: [
            { label: 'Receipt Number', value: 'RR-2026-0801-T' },
            { label: 'Total Monthly Contract Rent', value: '$1,600.00 USD' },
            { label: 'Rental Period', value: 'August 1, 2026 – August 31, 2026' },
            { label: 'Subsidy / Third-Party Portion', value: '$1,000.00 (Paid directly by Agency / Ref #HA-209)' },
            { label: 'Tenant Out-of-Pocket Portion', value: '$600.00 (Received August 1, 2026 via Check #412)' },
            { label: 'Combined Status', value: 'Paid in Full ($0.00 Remaining Balance)' },
            { label: 'Non-Rent Charges', value: 'None included on this receipt' },
          ],
          note: 'Illustrative example. Always check whether the specific agency requires its own official form instead of a generic receipt.',
        },
      },
    ],
    commonMistakes: [
      'Submitting a receipt that shows only the tenant’s portion without noting total contract rent.',
      'Not checking if the program requires its own downloadable official verification form.',
      'Submitting handwritten scraps missing dates or landlord signatures.',
    ],
    faqs: [
      {
        question: 'Can I use a generated PDF receipt for corporate relocation reimbursement?',
        answer: 'Many employers accept a signed PDF receipt paired with proof of payment (bank transfer screenshot or card receipt). Always confirm your company HR reimbursement policy first.',
      },
      {
        question: 'Should a landlord issue one receipt or two for a split payment?',
        answer: 'Either approach works, provided both documents clearly state total contract rent, which portion each receipt covers, and never double-count the same dollar.',
      },
    ],
    relatedIds: [
      'blog-partial-rent-payment-receipt',
      'blog-proof-of-rent-mortgage-visa',
      'blog-annual-rent-payment-statement',
    ],
    sources: [
      { label: 'HUD — Housing Choice Voucher Program Overview', url: 'https://www.hud.gov/topics/housing_choice_voucher_program_section_8', jurisdiction: 'US – Federal' },
      { label: 'GOV.UK — Help Paying Rent / Housing Costs Context', url: 'https://www.gov.uk/universal-credit', jurisdiction: 'UK' },
    ],
  },
  {
    id: 'blog-rental-scam-warning-signs',
    filename: 'rental-scam-warning-signs-checklist.html',
    title: 'Rental Scam Warning Signs: How to Verify a Landlord Before Paying Rent or Deposits',
    metaTitle: 'Rental Scam Checklist: 10 Red Flags Before Paying a Deposit | RentReceipt.online',
    metaDescription:
      'Protect yourself from fake listings and deposit scams. Use this practical 10-point checklist to verify a landlord, lease, and payment method before sending rent or deposit money.',
    excerpt:
      'A fake receipt cannot undo a scam payment. Learn the 10 biggest rental scam red flags and how to verify ownership before sending a single dollar of rent or security deposit.',
    category: 'Tenants',
    primaryKeyword: 'rental scam warning signs',
    secondaryKeywords: ['how to verify a landlord', 'apartment deposit scam red flags', 'fake rent receipt scam'],
    searchIntent: 'Informational',
    audience: 'Apartment hunters, students, expats, and first-time renters',
    readTime: '7 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Once you have verified a real landlord and signed a lease, document every legitimate payment with a clean receipt PDF.',
    intro: [
      'Scammers frequently send fake PDF "leases" and polished-looking "rent receipts" to trick renters into wiring security deposits for apartments they do not own or cannot legally rent. Always remember: **a receipt is only proof of a payment after you verify the landlord is real.**',
      'Bookmark or share this checklist before sending upfront rent, holding fees, or deposits—especially when moving to a new city or country.',
    ],
    sections: [
      {
        id: 'red-flags',
        heading: '10 Major Rental Scam Red Flags',
        paragraphs: [
          'Pause immediately and verify independently if you spot any combination of these warning signs:',
        ],
        bullets: [
          'Price is dramatically below similar apartments in the same neighborhood.',
          'The "landlord" claims to be traveling overseas, on missionary work, or unable to show the unit in person.',
          'You are asked to pay via gift cards, cryptocurrency, irreversible wire transfer, or cash app to a third party before signing.',
          'Extreme urgency ("Three other applicants are wiring right now—pay today to hold the keys").',
          'Refusal to allow an in-person tour or live video walkthrough showing unique exterior landmarks.',
          'Photos appear on multiple listings with different prices or reverse-image search shows old real estate sales listings.',
          'The person refuses to share their full legal name, business registration, or verifiable property management office.',
          'They send an unprompted photo of someone’s passport/ID to "prove trust" (often stolen from a previous victim).',
          'You are told to send a refundable deposit just to receive keys by courier.',
          'The lease contains vague address details, missing legal clauses, or mismatches the recipient’s bank account name.',
        ],
      },
      {
        id: 'verify-steps',
        heading: '5 Safe Verification Steps Before You Pay',
        paragraphs: [
          'Run through these quick checks before sending money:',
        ],
        steps: [
          'Search the exact street address + unit number online to see if it is actively listed for sale, short-term vacation rental, or owned by another agency.',
          'Check public property ownership records where available (e.g., county assessor in the US, HM Land Registry in England/Wales, or municipal records).',
          'Confirm the landlord’s or letting agent’s license/registration if your jurisdiction requires one (such as Scotland’s landlord register or licensed real estate brokerages).',
          'Inspect the unit in person (or via trusted local friend) and confirm the keys actually unlock the door.',
          'Use traceable payment methods to a verified landlord/escrow account, get a signed lease first, and document the deposit separately from month-one rent.',
        ],
        callout: {
          title: 'Never accept a receipt in place of verification',
          body: 'Anyone can type a name onto a receipt template. Always verify identity, ownership, and legal authority to lease BEFORE making any payment.',
          tone: 'warning',
        },
      },
    ],
    commonMistakes: [
      'Paying a "refundable viewing fee" or "key deposit" before seeing the property inside.',
      'Trusting emailed PDFs or stolen ID photos as sufficient proof of ownership.',
      'Paying with irreversible payment methods (gift cards, crypto, cash mailed in an envelope).',
    ],
    faqs: [
      {
        question: 'What should I do if I already sent money to a suspected rental scammer?',
        answer: 'Contact your bank or payment platform immediately to request a recall/fraud investigation, save all messages and receipts, and report the scam to your local police and national consumer protection agency (such as FTC ReportFraud in the US or Action Fraud in the UK).',
      },
      {
        question: 'Are genuine landlords offended if I ask to verify ownership?',
        answer: 'No. Legitimate landlords and licensed property managers deal with verification requests routinely and understand renters are protecting themselves from listing fraud.',
      },
    ],
    relatedIds: [
      'blog-security-deposit-receipt-guide',
      'blog-sublease-rent-receipt',
      'blog-rent-receipt-for-cash-payments',
    ],
    sources: [
      { label: 'FTC — Rental Listing Scams Consumer Advice', url: 'https://consumer.ftc.gov/articles/rental-listing-scams', jurisdiction: 'US – Federal' },
      { label: 'Action Fraud — Reporting Fraud & Scams (UK)', url: 'https://www.actionfraud.police.uk/', jurisdiction: 'UK' },
      { label: 'ACCC Scamwatch — Rental Scams (Australia)', url: 'https://www.scamwatch.gov.au/', jurisdiction: 'Australia' },
    ],
  },
  {
    id: 'blog-move-out-security-deposit-checklist',
    filename: 'move-out-deposit-return-checklist.html',
    title: 'Move-Out Checklist & Security Deposit Return Documentation (Get Your Deposit Back)',
    metaTitle: 'Move-Out Security Deposit Checklist & Documentation | RentReceipt.online',
    metaDescription:
      'Moving out soon? Use this practical move-out inspection and documentation checklist—photos, key return receipt, forwarding address, and final rent receipt—to avoid deposit disputes.',
    excerpt:
      'The easiest way to avoid unfair deposit deductions is a clean paper trail on move-out day. Use this shareable checklist for photos, final rent receipts, key return, and deposit tracking.',
    category: 'Tenants',
    primaryKeyword: 'move out security deposit checklist',
    secondaryKeywords: ['how to get security deposit back', 'move out inspection checklist', 'key return receipt'],
    searchIntent: 'Informational',
    audience: 'Tenants preparing to move out and landlords conducting turnover inspections',
    readTime: '7 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Create Your Rent Receipt',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Issue or request a clean final-month rent receipt marked "Paid in Full" to pair with your move-out inspection photos.',
    intro: [
      'Most security deposit disputes happen not because someone broke a wall, but because neither side documented the apartment’s condition, final rent balance, and exact key-return date.',
      'Whether you are a tenant hoping for a smooth full refund or a landlord running a professional turnover, documenting these five items on move-out day protects everyone.',
    ],
    sections: [
      {
        id: 'move-out-steps',
        heading: 'The 5-Part Move-Out Evidence Packet',
        paragraphs: [
          'Assemble all five items in one dated cloud folder the day you hand back the keys:',
        ],
        steps: [
          'Written move-out notice confirmation showing your agreed lease end date.',
          'Final rent receipt marked "Final Month / Paid in Full" (or prorated date range if moving out mid-month).',
          'Timestamped walk-through photos and one continuous video of every room, appliance, wall, floor, and closet after cleaning.',
          'Signed key return acknowledgement listing exact keys, fobs, parking passes, and garage remotes returned.',
          'Written forwarding address (and preferred refund method) sent via email so statutory deposit-return deadlines clearly begin.',
        ],
      },
      {
        id: 'wear-and-tear',
        heading: 'Normal Wear and Tear vs. Deductible Damage',
        paragraphs: [
          'Exact definitions vary by state, province, or nation, but most tenancy laws draw a practical distinction between aging from normal living and neglect/damage:',
        ],
        table: {
          headers: ['Typically Normal Wear & Tear', 'Typically Potentially Deductible Damage'],
          rows: [
            ['Light carpet flattening in hallways', 'Large stains, pet urine damage, or burns in carpet'],
            ['Minor paint fading or small pinholes', 'Large unpatched holes, unauthorized bright paint'],
            ['Worn door hinges or loose cabinet knobs', 'Broken doors, cracked mirrors, smashed fixtures'],
            ['Light scuffs on baseboards', 'Missing blinds, broken appliances from misuse'],
          ],
        },
        callout: {
          title: 'Know your local deposit-return deadline',
          body: 'Landlords typically have a legally set window (often 14–30 days depending on state/nation, or through a deposit protection scheme in the UK/Australia) to return the deposit or send an itemized list of deductions.',
          tone: 'info',
        },
      },
    ],
    commonMistakes: [
      'Moving out without photographing inside the oven, fridge, bathrooms, and closets.',
      'Leaving keys on the kitchen counter with no written handoff date.',
      'Forgetting to give the landlord a forwarding address in writing.',
      'Confusing your original security deposit receipt with last month’s rent unless the lease explicitly designates it as last month’s rent.',
    ],
    faqs: [
      {
        question: 'Can I skip paying my last month of rent and tell the landlord to keep my deposit?',
        answer: 'Generally no—unless your written lease explicitly labels the payment as "last month’s rent" or the landlord agrees in writing. Using a security deposit as rent without permission can breach your lease.',
      },
      {
        question: 'What if the landlord refuses to do a joint walk-through?',
        answer: 'Still record a detailed, timestamped video showing the empty cleaned apartment, meter readings, and key drop-off, then email a brief summary with your forwarding address immediately.',
      },
    ],
    relatedIds: [
      'blog-security-deposit-receipt-guide',
      'blog-prorated-rent-receipt',
      'blog-rent-payment-dispute-evidence',
    ],
    sources: [
      { label: 'GOV.UK — Tenancy Deposit Protection (England & Wales)', url: 'https://www.gov.uk/tenancy-deposit-protection', jurisdiction: 'UK – England & Wales' },
      { label: 'CA Courts Self-Help — Security Deposits', url: 'https://selfhelp.courts.ca.gov/guide-security-deposits-california', jurisdiction: 'US – CA' },
    ],
  },
  {
    id: 'blog-rent-payment-dispute-evidence',
    filename: 'rent-payment-dispute-evidence-guide.html',
    title: 'Landlord Says You Didn’t Pay Rent? How to Build a Clear Payment Evidence Packet',
    metaTitle: 'Disputed Rent Payment? Evidence Packet Checklist | RentReceipt.online',
    metaDescription:
      'Received a late notice for rent you already paid? Stay calm and assemble a chronological proof-of-payment packet using bank references, receipts, and written communication.',
    excerpt:
      'Bookkeeping mistakes, delayed ACH transfers, and uncredited checks happen. Learn how to assemble a calm, chronological payment evidence packet to resolve a disputed rent balance fast.',
    category: 'Payments & Records',
    primaryKeyword: 'disputed rent payment proof',
    secondaryKeywords: ['landlord says I did not pay rent', 'proof I paid rent', 'rent payment error evidence'],
    searchIntent: 'Informational',
    audience: 'Tenants resolving missing/uncredited rent claims and landlords reconciling errors',
    readTime: '6 min read',
    lastReviewed: '2026-12-24',
    ctaLabel: 'Generate Multiple Rent Receipts',
    ctaTarget: 'rent-receipt',
    ctaContext: 'Organize clear payment summaries and monthly receipt records paired with your bank or transfer reference numbers.',
    intro: [
      'Receiving a late-rent notice for a month you know you paid is stressful—but in many cases it stems from a simple clerical error: a check deposited to the wrong unit, a bank transfer with no apartment number in the memo line, or an outdated property management ledger.',
      'Responding politely in writing with a clean, chronological evidence packet resolves most errors quickly—and protects you if the issue escalates to a formal tribunal or court.',
    ],
    sections: [
      {
        id: 'evidence-checklist',
        heading: 'What to Put in Your Proof-of-Payment Packet',
        paragraphs: [
          'Combine independent third-party proof with your receipts rather than sending a screenshot with no context:',
        ],
        bullets: [
          'Bank statement excerpt showing the cleared debit (date posted, exact amount, payee name).',
          'Electronic transfer confirmation (ACH/Zelle/Faster Payments/Interac/SEPA/UPI reference ID).',
          'Front and back image of a cleared check, or money order stub + postal tracking receipt.',
          'Any rent receipt issued for that month (receipt number, date, and signature).',
          'A concise 1-page timeline table listing date sent, date cleared, amount, method, and reference number.',
        ],
      },
      {
        id: 'response-steps',
        heading: 'Step-by-Step: How to Respond Without Escalating',
        paragraphs: [
          'Keep every communication polite, factual, and in writing (email or certified mail where appropriate for formal notices):',
        ],
        steps: [
          'Verify on your own bank account that the payment actually cleared and was not bounced, reversed, or pending.',
          'Check whether the memo/reference line accidentally omitted your apartment number or had a typo.',
          'Reply in writing within 24 hours attaching your evidence packet and requesting written confirmation that the ledger has been updated.',
          'If a formal pay-or-quit notice or tribunal filing is involved, do NOT ignore deadlines—consult a local tenant legal aid office or attorney promptly.',
        ],
        callout: {
          title: 'Never ignore a formal notice deadline',
          body: 'Even if a notice was sent by mistake, statutory response windows matter. Keep proof you sent your evidence, and seek qualified local legal guidance if the landlord does not withdraw the notice in writing.',
          tone: 'warning',
        },
      },
    ],
    commonMistakes: [
      'Arguing strictly by phone or text with no email trail or attached payment proof.',
      'Sending a "pending" payment screenshot before verifying the money actually left your account.',
      'Paying the same month twice in panic without getting written clarification of how the credit will be applied.',
    ],
    faqs: [
      {
        question: 'What if I paid cash and never got a receipt?',
        answer: 'Gather any supporting clues right away: ATM withdrawal record on that date, text/WhatsApp messages confirming delivery, and witnesses. Ask the landlord in writing for a dated receipt acknowledging the payment, and consider switching to traceable bank transfers going forward.',
      },
      {
        question: 'Does writing my apartment number in the transfer memo help?',
        answer: 'Yes—always include the property address/unit and month (e.g., "Apt 4B Rent – Sept 2026") on every bank transfer, check, or e-Transfer to prevent misapplied payments.',
      },
    ],
    relatedIds: [
      'blog-rent-receipt-for-cash-payments',
      'blog-tenant-rent-receipt-record-keeping',
      'blog-move-out-security-deposit-checklist',
    ],
    sources: [
      { label: 'Citizens Information — Tenants’ Rights & Obligations (Ireland)', url: 'https://www.citizensinformation.ie/en/housing/renting-a-home/tenants-rights-and-obligations/', jurisdiction: 'Ireland' },
      { label: 'CFPB — Consumer Complaint & Financial Dispute Resources', url: 'https://www.consumerfinance.gov/complaint/', jurisdiction: 'US – Federal' },
    ],
  },
];
