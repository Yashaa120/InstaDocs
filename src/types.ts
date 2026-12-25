export type SignatureMode = 'upload' | 'type' | 'draw' | 'none';
export type ReceiptTemplate = 'modern' | 'classic' | 'minimalist' | 'simple_paper' | 'corporate';

export type SupportedCurrency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'INR';

export interface CurrencyConfig {
  code: SupportedCurrency;
  symbol: string;
  name: string;
  country: string;
  flag: string;
  formatLocale: string;
  majorName: string;
  majorPlural: string;
  minorName: string;
  minorPlural: string;
}

export const SUPPORTED_CURRENCIES: Record<SupportedCurrency, CurrencyConfig> = {
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'US Dollar',
    country: 'United States',
    flag: '🇺🇸',
    formatLocale: 'en-US',
    majorName: 'Dollar',
    majorPlural: 'Dollars',
    minorName: 'Cent',
    minorPlural: 'Cents',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    name: 'Euro',
    country: 'European Union',
    flag: '🇪🇺',
    formatLocale: 'de-DE',
    majorName: 'Euro',
    majorPlural: 'Euros',
    minorName: 'Cent',
    minorPlural: 'Cents',
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'British Pound',
    country: 'United Kingdom',
    flag: '🇬🇧',
    formatLocale: 'en-GB',
    majorName: 'Pound',
    majorPlural: 'Pounds',
    minorName: 'Pence',
    minorPlural: 'Pence',
  },
  CAD: {
    code: 'CAD',
    symbol: '$',
    name: 'Canadian Dollar',
    country: 'Canada',
    flag: '🇨🇦',
    formatLocale: 'en-CA',
    majorName: 'Dollar',
    majorPlural: 'Dollars',
    minorName: 'Cent',
    minorPlural: 'Cents',
  },
  AUD: {
    code: 'AUD',
    symbol: '$',
    name: 'Australian Dollar',
    country: 'Australia',
    flag: '🇦🇺',
    formatLocale: 'en-AU',
    majorName: 'Dollar',
    majorPlural: 'Dollars',
    minorName: 'Cent',
    minorPlural: 'Cents',
  },
  INR: {
    code: 'INR',
    symbol: '₹',
    name: 'Indian Rupee',
    country: 'India',
    flag: '🇮🇳',
    formatLocale: 'en-IN',
    majorName: 'Rupee',
    majorPlural: 'Rupees',
    minorName: 'Paise',
    minorPlural: 'Paise',
  },
};

export interface RentReceiptData {
  tenantName: string;
  landlordName: string;
  monthlyRent: number | string;
  propertyAddress: string;
  currency?: SupportedCurrency;
  currencySymbol?: string;
  landlordPan: string;
  isMultiMonth: boolean;
  singleMonth: number; // 0 - 11
  singleYear: number;
  startMonth: number; // 0 - 11
  startYear: number;
  endMonth: number; // 0 - 11
  endYear: number;
  paymentMode: string;
  receiptNoPrefix: string;
  customDate?: string;
  transactionRef?: string; // UTR / UPI Ref / Cheque No / Bank Txn ID for Court & Audit verification
  templateFormat?: ReceiptTemplate;
  // Signature 3 Options
  signatureMode: SignatureMode;
  signatureUploadUrl?: string;
  signatureTypedText?: string;
  signatureTypedFont?: 'Dancing Script' | 'Sacramento';
  signatureDrawnDataUrl?: string;
}

export type ActivePage =
  | 'home'
  | 'in' // Indian Landing Page (/in or /hra)
  | 'us' // US / International Landing Page (/us or /us-rent-receipt.html)
  | 'uk' // UK Landing Page (/uk or /uk-rent-receipt.html)
  | 'canada' // Canada Landing Page (/canada or /canada-rent-receipt.html)
  | 'rent-receipt'
  | 'tool' // alias for rent-receipt
  | 'salary-slip'
  | 'affidavit'
  | 'hra-calculator'
  | 'form-12bb'
  | 'landlord-pan'
  | 'resources'
  | 'blog'
  | 'blog-rent-to-parents'
  | 'blog-fake-rent-receipts'
  | 'blog-section-80gg'
  | 'blog-rent-agreement-vs-receipt'
  | 'blog-how-to-write-a-rent-receipt'
  | 'blog-free-rent-receipt-template'
  | 'blog-rent-receipt-vs-rent-invoice'
  | 'blog-what-information-rent-receipt-include'
  | 'blog-how-to-create-monthly-rent-receipts'
  | 'blog-security-deposit-receipt-guide'
  | 'blog-rent-receipt-for-cash-payments'
  | 'blog-partial-rent-payment-receipt'
  | 'blog-digital-vs-paper-rent-receipts'
  | 'blog-rent-receipts-for-roommates'
  | 'blog-commercial-rent-receipts-guide'
  | 'blog-landlord-rental-payment-records'
  | 'blog-correct-an-incorrect-rent-receipt'
  | 'blog-annual-rent-payment-statement'
  | 'blog-tenant-rent-receipt-record-keeping'
  | 'blog-prorated-rent-receipt'
  | 'blog-rent-receipt-late-fee'
  | 'blog-proof-of-rent-mortgage-visa'
  | 'blog-sublease-rent-receipt'
  | 'blog-australia-rent-receipt-guide'
  | 'blog-ireland-rent-receipt-guide'
  | 'blog-rent-receipt-for-housing-assistance'
  | 'blog-rental-scam-warning-signs'
  | 'blog-move-out-security-deposit-checklist'
  | 'blog-rent-payment-dispute-evidence'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'contact'
  | 'guide'
  | 'verify'
  | 'faq';

export interface MonthPeriod {
  monthIndex: number;
  monthName: string;
  year: number;
  receiptNumber: string;
  receiptDate: string;
  startDate: string;
  endDate: string;
}

export interface SalarySlipData {
  // Company Information
  companyName: string;
  companyAddress: string;
  companyLogoUrl?: string;
  payslipTitle: string;
  
  // Employee Information
  employeeName: string;
  employeeId: string;
  designation: string;
  department: string;
  joiningDate?: string;
  bankName?: string;
  bankAccountNo?: string;
  panNumber?: string;
  uanNumber?: string;
  
  // Period & Dates
  salaryMonth: string; // e.g. "August 2026"
  payDays: number;
  paidDays: number;
  payDate: string;
  payslipNumber: string;

  // Earnings Breakdown
  basicPay: number | string;
  hra: number | string;
  conveyanceAllowance: number | string;
  specialAllowance: number | string;
  customEarnings: { label: string; amount: number | string }[];

  // Deductions Breakdown
  providentFund: number | string;
  professionalTax: number | string;
  tds: number | string;
  customDeductions: { label: string; amount: number | string }[];

  // Payment method & notes
  paymentMode: string;
  transactionRef?: string;
  remarks?: string;

  // Visual Template
  templateFormat: 'corporate' | 'modern' | 'classic' | 'simple_paper';

  // Employer Signature (3 modes)
  signatureMode: SignatureMode;
  signatureUploadUrl?: string;
  signatureTypedText?: string;
  signatureTypedFont?: 'Dancing Script' | 'Sacramento';
  signatureDrawnDataUrl?: string;
  signatoryTitle?: string;
}

export type AffidavitPurpose =
  | 'address_proof'
  | 'name_change'
  | 'income_declaration'
  | 'gap_declaration'
  | 'lost_document'
  | 'custom';

export interface AffidavitData {
  // Declarant / Deponent Info
  declarantName: string;
  relationType: 's/o' | 'd/o' | 'w/o' | 'c/o';
  relativeName: string;
  age: number | string;
  occupation: string;
  idProofType: string;
  idProofNumber: string;

  // Addresses
  currentAddress: string;
  hasDifferentPermanentAddress: boolean;
  permanentAddress: string;

  // Purpose & Content
  purpose: AffidavitPurpose;
  customTitle?: string;
  statementClauses: string[];
  
  // Execution details
  declarationDate: string;
  place: string;

  // Template / Stamp mode
  templateFormat: 'formal_stamp' | 'clean_paper' | 'court_format';
  showStampMarginNotice: boolean;

  // Deponent Signature (3 modes)
  signatureMode: SignatureMode;
  signatureUploadUrl?: string;
  signatureTypedText?: string;
  signatureTypedFont?: 'Dancing Script' | 'Sacramento';
  signatureDrawnDataUrl?: string;
}

