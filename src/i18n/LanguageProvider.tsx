import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type Lang } from "./language";

const STORAGE_KEY = "lang";

const TITLES: Record<Lang, string> = {
  sv: "Hannes Linnér · Webbutvecklare",
  en: "Hannes Linnér · Web Developer",
};

const readInitial = (): Lang => {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "en" || stored === "sv" ? stored : "sv";
};

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(readInitial);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
  );
};

export default LanguageProvider;
