import { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { companyLetters, generalLetter } from "../../data/letters";
import { resume } from "../../data/resume";
import portrait from "../../assets/portrait.jpg";
import "../../styles/document.scss";
import "./letter.scss";

const Letter = () => {
  const { company: companyKey } = useParams();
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
  const date = new Date().toLocaleDateString("sv-SE", {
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
        <p>Personligt brev{company ? ` – ${company.company}` : ""}</p>
        <div className="letter__actions">
          <button type="button" onClick={copyLink}>
            {copied ? "Länk kopierad!" : "Kopiera länk"}
          </button>
          <button type="button" onClick={() => window.print()}>
            Skriv ut / spara som PDF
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
                Till: <strong>{company.company}</strong>
              </p>
            )}
          </div>
        </header>

        {company?.role && (
          <h1 className="letter__subject">
            Ansökan: {company.role}
            {company.jobUrl && (
              <a className="letter__job-link" href={company.jobUrl} target="_blank" rel="noreferrer">
                Se annonsen ↗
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
