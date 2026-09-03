'use client';

import React, { createContext, useContext, useSyncExternalStore, useCallback, useMemo, useEffect } from 'react';
import { Language, TranslationDictionary } from './types';
import { DICTIONARIES } from './dictionaries';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationDictionary;
  isBurmese: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'aura_language_pref';

let languageListeners: Array<() => void> = [];

function subscribeLanguage(listener: () => void) {
  languageListeners.push(listener);
  return () => {
    languageListeners = languageListeners.filter(l => l !== listener);
  };
}

function notifyLanguageListeners() {
  for (const listener of languageListeners) {
    listener();
  }
}

function getLanguageSnapshot(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'my' || saved === 'en') {
      return saved as Language;
    }
  } catch {
    // Ignore
  }
  return 'en';
}

function getServerLanguageSnapshot(): Language {
  return 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  const setLanguage = useCallback((lang: Language) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = lang;
        document.documentElement.classList.toggle('font-burmese', lang === 'my');
        document.body.classList.toggle('font-burmese', lang === 'my');
      }
    } catch {
      // Ignore
    }
    notifyLanguageListeners();
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'my' : 'en');
  }, [language, setLanguage]);

  // Synchronize document lang for Burmese (`my`) and English
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = language;
    document.documentElement.classList.toggle('font-burmese', language === 'my');
    document.body.classList.toggle('font-burmese', language === 'my');
  }, [language]);

  const value = useMemo(() => {
    return {
      language,
      setLanguage,
      toggleLanguage,
      t: DICTIONARIES[language],
      isBurmese: language === 'my',
    };
  }, [language, setLanguage, toggleLanguage]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
