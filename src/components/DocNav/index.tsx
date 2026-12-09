import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { LANGUAGES, useLang, type Lang } from "../../i18n/language";

const copy: Record<Lang, { documents: string; letter: string; language: string }> = {
  sv: { documents: "Dokument", letter: "Personligt brev", language: "Språk" },
  en: { documents: "Documents", letter: "Cover letter", language: "Language" },
};

type DocNavProps = {
  current: "cv" | "letter";
  children?: ReactNode;
};

const DocNav = ({ current, children }: DocNavProps) => {
  const { lang, setLang } = useLang();
  const t = copy[lang];

  return (
    <div className="doc-toolbar">
      <nav className="doc-toolbar__switch" aria-label={t.documents}>
        <Link to="/cv" aria-current={current === "cv" ? "page" : undefined}>
          CV
        </Link>
        <Link to="/brev" aria-current={current === "letter" ? "page" : undefined}>
          {t.letter}
        </Link>
      </nav>
      <div className="doc-toolbar__actions">
        <div className="doc-toolbar__lang" role="group" aria-label={t.language}>
          {LANGUAGES.map((option) => (
            <button
              key={option.code}
              type="button"
              lang={option.code}
              aria-pressed={lang === option.code}
              className={lang === option.code ? "is-active" : undefined}
              onClick={() => setLang(option.code)}
            >
              {option.code.toUpperCase()}
            </button>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
};

export default DocNav;
