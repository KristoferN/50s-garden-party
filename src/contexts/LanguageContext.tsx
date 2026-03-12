import React, { createContext, useContext, useState } from 'react';
import { Language, translations } from '@/translations';
import { config } from '@/config';

type TranslationStrings = typeof translations['sv'] | typeof translations['en'];

type LanguageContextType = {
  lang: Language;
  setLang: (l: Language) => void;
  t: TranslationStrings;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: config.defaultLanguage,
  setLang: () => {},
  t: translations[config.defaultLanguage] as TranslationStrings,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(config.defaultLanguage);
  return (
    <LanguageContext.Provider value={{ 'lang': 'sv', setLang, t: translations['sv'] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
