/**
 * Bilingual i18n state for the whole app: current language, the translation
 * dictionary, and a language toggle.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type Lang } from '@/data/translations';

type Translations = typeof translations.en;

interface LanguageContextType {
  lang: Lang;
  t: Translations;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const LANG_STORAGE_KEY = 'hands-of-mercy-lang';

function storedLang(): Lang {
  try {
    // A returning visitor who switched to Nepali should not be reset to
    // English on every reload; anything unexpected falls back to English.
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'ne' ? 'ne' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(storedLang);
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ne' : 'en'));

  // Keep <html lang> in sync so screen readers pronounce Nepali copy with
  // Nepali rules instead of reading Devanagari as English.
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Storage can be unavailable (private mode); language still works
      // for the current visit.
    }
  }, [lang]);

  const value: LanguageContextType = {
    lang,
    t: translations[lang] as Translations,
    toggleLang,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
