import { createContext, useContext } from "react";

export type Lang = "sv" | "en";

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "sv", label: "Svenska" },
  { code: "en", label: "English" },
];

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

export const LanguageContext = createContext<LanguageContextValue>({
  lang: "sv",
  setLang: () => {},
});

export const useLang = () => useContext(LanguageContext);
