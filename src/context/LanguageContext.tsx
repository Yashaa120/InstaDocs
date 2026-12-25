import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getCurrentLanguage,
  getLanguageDirection,
  setGoogleTranslateCookie,
} from '../utils/languageUtils';
import { TranslationKey, getTranslation } from '../utils/translations';

interface LanguageContextType {
  language: string;
  dir: 'ltr' | 'rtl';
  setLanguage: (lang: string) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  dir: 'ltr',
  setLanguage: () => {},
  t: (key) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<string>(() => getCurrentLanguage());
  const dir = getLanguageDirection(language);

  const setLanguage = (newLang: string) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem('user_selected_language', newLang);
    } catch {
      // ignore storage errors
    }
    setGoogleTranslateCookie(newLang);

    const nextDir = getLanguageDirection(newLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLang;
      document.documentElement.dir = nextDir;
      document.body.dir = nextDir;
    }

    // Trigger google translate widget only if user selected a language and widget is mounted
    const select = document.querySelector('select.goog-te-combo') as HTMLSelectElement | null;
    if (select) {
      select.value = newLang === 'en' ? '' : newLang;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };

  useEffect(() => {
    const initialLang = getCurrentLanguage();
    const initialDir = getLanguageDirection(initialLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = initialLang;
      document.documentElement.dir = initialDir;
      document.body.dir = initialDir;
    }
  }, []);

  const t = (key: TranslationKey): string => {
    return getTranslation(key, language);
  };

  return (
    <LanguageContext.Provider value={{ language, dir, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
