import { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { companyLetters, generalLetters } from "../../data/letters";
import { resumes } from "../../data/resume";
import { useLang, type Lang } from "../../i18n/language";
import portrait from "../../assets/portrait.jpg";
import "../../styles/document.scss";
import "./letter.scss";

const copy: Record<
  Lang,
  {
    title: string;
    copied: string;
    copy: string;
    print: string;
    to: string;
    application: string;
    jobAd: string;
    dateLocale: string;
  }
> = {
  sv: {
    title: "Personligt brev",
    copied: "Länk kopierad!",
    copy: "Kopiera länk",
    print: "Skriv ut / spara som PDF",
    to: "Till",
    application: "Ansökan",
    jobAd: "Se annonsen ↗",
    dateLocale: "sv-SE",
  },
  en: {
    title: "Cover letter",
    copied: "Link copied!",
    copy: "Copy link",
    print: "Print / save as PDF",
    to: "To",
    application: "Application",
    jobAd: "View the job ad ↗",
    dateLocale: "en-GB",
  },
};

const Letter = () => {
  const { company: companyKey } = useParams();
  const { lang } = useLang();
  const t = copy[lang];
  const resume = resumes[lang];
  const generalLetter = generalLetters[lang];
  const [copied, setCopied] = useState(false);

  const company = companyKey ? companyLetters[companyKey.toLowerCase()] : undefined;

  if (companyKey && !company) {
    return <Navigate replace to="/brev" />;
  }

  const greeting = company?.greeting ?? generalLetter.greeting;
  const paragraphs = [
    ...(company?.intro ?? []),
    ...(company?.paragraphs ?? generalLetter.paragraphs),
    ...(company?.outro ?? []),
  ];
  const closing = company?.closing ?? generalLetter.closing;
  const date = new Date().toLocaleDateString(t.dateLocale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="doc-page">
      <div className="doc-toolbar">
        <p>
          {t.title}
          {company ? ` – ${company.company}` : ""}
        </p>
        <div className="letter__actions">
          <button type="button" onClick={copyLink}>
            {copied ? t.copied : t.copy}
          </button>
          <button type="button" onClick={() => window.print()}>
            {t.print}
          </button>
        </div>
      </div>

      <article className="doc letter">
        <header className="letter__head">
          <img
            src={portrait}
            alt={resume.name}
            className="letter__portrait"
            width={96}
            height={96}
          />
          <div className="letter__sender-info">
            <p className="letter__sender">{resume.name}</p>
            <p className="doc-muted">{resume.title}</p>
            {resume.contacts
              .filter((contact) => contact.href)
              .map((contact) => (
                <p key={contact.label} className="doc-muted">
                  <a href={contact.href}>{contact.value}</a>
                </p>
              ))}
          </div>
          <div className="letter__meta">
            <p>
              {resume.location}, {date}
            </p>
            {company && (
              <p>
                {t.to}: <strong>{company.company}</strong>
              </p>
            )}
          </div>
        </header>

        {company?.role && (
          <h1 className="letter__subject">
            {t.application}: {company.role}
            {company.jobUrl && (
              <a className="letter__job-link" href={company.jobUrl} target="_blank" rel="noreferrer">
                {t.jobAd}
              </a>
            )}
          </h1>
        )}

        <div className="letter__body">
          <p>{greeting}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <footer className="letter__signature">
          <p>{closing},</p>
          <p className="letter__sender">{resume.name}</p>
        </footer>
      </article>
    </div>
  );
};

export default Letter;
