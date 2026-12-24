
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  translations,
  type Language,
} from "@/data/translations";

// English aur Hindi dono ke liye common translation type
type Translation = {
  [Key in keyof typeof translations.en]: string;
};

type LanguageContextType = {
  lang: Language;
  setLang: (language: Language) => void;
  t: Translation;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("pitambara-language");

    if (savedLanguage === "hi" || savedLanguage === "en") {
      setLangState(savedLanguage);
    }
  }, []);

  const setLang = (language: Language) => {
    setLangState(language);
    localStorage.setItem("pitambara-language", language);
  };

  useEffect(() => {
    document.documentElement.lang = lang;

    document.documentElement.classList.toggle(
      "font-devanagari",
      lang === "hi"
    );
  }, [lang]);

  const value: LanguageContextType = {
    lang,
    setLang,
    t: translations[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
