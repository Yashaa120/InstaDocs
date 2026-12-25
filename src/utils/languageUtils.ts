export interface LanguageOption {
  code: string;
  nativeName: string;
  name: string;
  dir?: 'ltr' | 'rtl';
  hasNativeUiStrings?: boolean;
}

/**
 * Languages supported by the UI switcher.
 * Only languages with `hasNativeUiStrings: true` have built-in translated UI strings
 * in `src/utils/translations.ts`. Others are available as browser-side UI fallback
 * via Google Translate ONLY when the user explicitly selects them.
 */
export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', name: 'English', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'es', nativeName: 'Español', name: 'Spanish', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'fr', nativeName: 'Français', name: 'French', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'de', nativeName: 'Deutsch', name: 'German', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'pt', nativeName: 'Português', name: 'Portuguese', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'ar', nativeName: 'العربية', name: 'Arabic', dir: 'rtl', hasNativeUiStrings: true },
  { code: 'hi', nativeName: 'हिन्दी', name: 'Hindi', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'ja', nativeName: '日本語', name: 'Japanese', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'zh-CN', nativeName: '中文 (简体)', name: 'Chinese (Simplified)', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'ru', nativeName: 'Русский', name: 'Russian', dir: 'ltr', hasNativeUiStrings: true },
  { code: 'it', nativeName: 'Italiano', name: 'Italian', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'nl', nativeName: 'Nederlands', name: 'Dutch', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'id', nativeName: 'Bahasa Indonesia', name: 'Indonesian', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'bn', nativeName: 'বাংলা', name: 'Bengali', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'te', nativeName: 'తెలుగు', name: 'Telugu', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'mr', nativeName: 'मराठी', name: 'Marathi', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'ta', nativeName: 'தமிழ்', name: 'Tamil', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'gu', nativeName: 'ગુજરાતી', name: 'Gujarati', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', name: 'Kannada', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'ml', nativeName: 'മലയാളം', name: 'Malayalam', dir: 'ltr', hasNativeUiStrings: false },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', name: 'Punjabi', dir: 'ltr', hasNativeUiStrings: false },
];

export const RTL_LANGUAGE_CODES = new Set(['ar', 'he', 'fa', 'ur']);

export function getLanguageDirection(langCode: string): 'ltr' | 'rtl' {
  const base = (langCode || 'en').split('-')[0].toLowerCase();
  return RTL_LANGUAGE_CODES.has(base) ? 'rtl' : 'ltr';
}

const STORAGE_KEY = 'user_selected_language';

/**
 * Sets Google Translate cookie across all domain levels so the widget picks it up
 */
export function setGoogleTranslateCookie(langCode: string) {
  if (typeof document === 'undefined') return;

  const cookieVal = langCode === 'en' ? '' : `/en/${langCode}`;
  const host = window.location.hostname;
  const domainParts = host.split('.');
  const rootDomain = domainParts.length > 1 ? `.${domainParts.slice(-2).join('.')}` : host;

  if (langCode === 'en') {
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${host};`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${rootDomain};`;
  } else {
    document.cookie = `googtrans=${cookieVal}; path=/;`;
    document.cookie = `googtrans=${cookieVal}; path=/; domain=${host};`;
    document.cookie = `googtrans=${cookieVal}; path=/; domain=${rootDomain};`;
  }
}

/**
 * Reads the current language from localStorage or browser preference.
 * Zero third-party IP geolocation network calls.
 */
export function getCurrentLanguage(): string {
  if (typeof window === 'undefined') return 'en';

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }

  // Fallback check googtrans cookie
  if (typeof document !== 'undefined') {
    const match = document.cookie.match(/googtrans=\/[a-zA-Z-]+\/([a-zA-Z-]+)/);
    if (match && match[1]) {
      const lang = match[1];
      if (SUPPORTED_LANGUAGES.some((l) => l.code === lang)) {
        return lang;
      }
    }
  }

  return 'en';
}

function applyToGoogleCombo(langCode: string): boolean {
  const select = document.querySelector('select.goog-te-combo') as HTMLSelectElement | null;
  if (!select) return false;

  let targetValue = '';

  if (langCode !== 'en') {
    const codeLower = langCode.toLowerCase();
    const baseCode = langCode.split('-')[0].toLowerCase();

    for (let i = 0; i < select.options.length; i++) {
      const optVal = select.options[i].value;
      const optValLower = optVal.toLowerCase();
      if (optValLower === codeLower || optValLower === baseCode || optValLower.startsWith(baseCode)) {
        targetValue = optVal;
        break;
      }
    }

    if (!targetValue) {
      targetValue = langCode;
    }
  } else {
    targetValue = '';
  }

  select.value = targetValue;
  select.dispatchEvent(new Event('change', { bubbles: true }));
  select.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
}

/**
 * Programmatically triggers Google Translate widget to translate page
 */
export function triggerGoogleTranslate(langCode: string) {
  setGoogleTranslateCookie(langCode);
  try {
    localStorage.setItem(STORAGE_KEY, langCode);
  } catch {
    // ignore storage errors
  }

  const success = applyToGoogleCombo(langCode);
  if (!success) {
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      const done = applyToGoogleCombo(langCode);
      if (done || attempts > 60) {
        clearInterval(interval);
      }
    }, 80);
  }
}

/**
 * Kept as a privacy-first stub so no external IP geolocation request (ipapi.co)
 * is sent without user consent. Users can always choose their language manually.
 */
export async function detectVisitorLanguage(): Promise<string> {
  return getCurrentLanguage();
}
