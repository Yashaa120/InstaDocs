/**
 * Privacy-safe, non-PII event counters stored strictly in browser localStorage.
 * NEVER records tenant names, landlord names, addresses, amounts, tax IDs,
 * or any document contents. Zero third-party analytics scripts or network calls.
 */

export type SafeEventName =
  | 'generator_opened'
  | 'pdf_download_attempt'
  | 'pdf_download_success'
  | 'calculator_opened'
  | 'cta_clicked';

const COUNTERS_KEY = 'rr_local_usage_counters_v1';

export interface UsageCounters {
  generator_opened: number;
  pdf_download_attempt: number;
  pdf_download_success: number;
  calculator_opened: number;
  cta_clicked: number;
  lastEventAt?: string;
}

const DEFAULT_COUNTERS: UsageCounters = {
  generator_opened: 0,
  pdf_download_attempt: 0,
  pdf_download_success: 0,
  calculator_opened: 0,
  cta_clicked: 0,
};

export function recordUsageEvent(event: SafeEventName, meta?: { source?: string; format?: string }) {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(COUNTERS_KEY);
    const current: UsageCounters = raw ? { ...DEFAULT_COUNTERS, ...JSON.parse(raw) } : { ...DEFAULT_COUNTERS };
    current[event] = (current[event] || 0) + 1;
    current.lastEventAt = new Date().toISOString();
    localStorage.setItem(COUNTERS_KEY, JSON.stringify(current));

    // Dispatch a DOM CustomEvent so an owner can optionally attach a consented tracker later
    window.dispatchEvent(
      new CustomEvent('rr:usage', {
        detail: {
          event,
          source: meta?.source || 'app',
          format: meta?.format || undefined,
          timestamp: current.lastEventAt,
        },
      })
    );
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function getLocalUsageCounters(): UsageCounters {
  if (typeof window === 'undefined') return { ...DEFAULT_COUNTERS };
  try {
    const raw = localStorage.getItem(COUNTERS_KEY);
    return raw ? { ...DEFAULT_COUNTERS, ...JSON.parse(raw) } : { ...DEFAULT_COUNTERS };
  } catch {
    return { ...DEFAULT_COUNTERS };
  }
}
