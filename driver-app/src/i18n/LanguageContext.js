import React, { createContext, useState, useContext, useEffect } from 'react';
import { storage } from '../utils/storage';
import en from './en';
import ta from './ta';

const LANG_STORAGE_KEY = 'REVROUTE_DRIVER_LANG';

const translations = { en, ta };

const LanguageContext = createContext({});

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLang = await storage.getItem(LANG_STORAGE_KEY);
        if (savedLang && (savedLang === 'en' || savedLang === 'ta')) {
          setLanguageState(savedLang);
        }
      } catch (err) {
        console.warn('Failed to load language preference:', err);
      }
    };
    loadLanguage();
  }, []);

  const setLanguage = async (lang) => {
    if (lang !== 'en' && lang !== 'ta') return;
    setLanguageState(lang);
    try {
      await storage.setItem(lang, LANG_STORAGE_KEY);
    } catch (err) {
      console.warn('Failed to save language preference:', err);
    }
  };

  const t = (key, fallback) => {
    const langDict = translations[language] || translations.en;
    if (langDict && langDict[key] !== undefined) {
      return langDict[key];
    }
    if (translations.en[key] !== undefined) {
      return translations.en[key];
    }
    return fallback !== undefined ? fallback : key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isTamil: language === 'ta',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
