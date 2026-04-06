"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { tr } from "@/translations/tr";
import { en } from "@/translations/en";

type Language = "tr" | "en";
export type Translations = typeof tr;

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLangState] = useState<Language>("tr");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("ainovas_lang") as Language;
    if (saved && (saved === "tr" || saved === "en")) {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("ainovas_lang", newLang);
  };

  const t = lang === "en" ? en : tr;

  // Render children immediately but default to "tr" before hydration to prevent mismatch
  // If we really want to prevent hydration mismatch entirely, we could avoid rendering texts before mount
  // However, for a landing page, we want text to show immediately for SEO.
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
