import type { ReactNode } from "react";
import { resumes } from "../../data/resume";
import { LANGUAGES, useLang, type Lang } from "../../i18n/language";
import "../../styles/document.scss";
import "./resume.scss";

const copy: Record<
  Lang,
  {
    print: string;
    language: string;
    profile: string;
    experience: string;
    education: string;
    skills: string;
    projects: string;
    strengths: string;
    languages: string;
    tech: string;
  }
> = {
  sv: {
    print: "Skriv ut / spara som PDF",
    language: "Språk",
    profile: "Profil",
    experience: "Arbetslivserfarenhet",
    education: "Utbildning",
    skills: "Kompetenser",
    projects: "Egna projekt",
    strengths: "Styrkor",
    languages: "Språk",
    tech: "Tekniker",
  },
  en: {
    print: "Print / save as PDF",
    language: "Language",
    profile: "Profile",
    experience: "Work experience",
    education: "Education",
    skills: "Skills",
    projects: "Personal projects",
    strengths: "Strengths",
    languages: "Languages",
    tech: "Tech",
  },
};

type ResumeProps = {
  titleId?: string;
  toolbarExtra?: ReactNode;
};

const Resume = ({ titleId, toolbarExtra }: ResumeProps) => {
  const { lang, setLang } = useLang();
  const t = copy[lang];
  const resume = resumes[lang];

  return (
    <div className="doc-page">
      <div className="doc-toolbar">
        <p>CV – {resume.name}</p>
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
          {toolbarExtra}
          <button type="button" onClick={() => window.print()}>
            {t.print}
          </button>
        </div>
      </div>

      <article className="doc resume">
        <header className="resume__head">
          <h1 id={titleId} className="resume__name">{resume.name}</h1>
          <p className="resume__title">{resume.title}</p>
          <ul className="resume__contacts">
            {resume.contacts.map((contact) => (
              <li key={contact.label}>
                <span className="doc-muted">{contact.label}: </span>
                {contact.href ? <a href={contact.href}>{contact.value}</a> : contact.value}
              </li>
            ))}
          </ul>
        </header>

        <section className="doc-section">
          <h2 className="doc-section__title">{t.profile}</h2>
          {resume.profile.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="doc-section">
          <h2 className="doc-section__title">{t.experience}</h2>
          {resume.experience.map((job) => (
            <div key={`${job.company}-${job.period}`} className="resume__entry">
              <div className="resume__entry-head">
                <h3>
                  {job.title}, {job.company}
                  {job.location && <span className="doc-muted"> · {job.location}</span>}
                </h3>
                <span className="resume__period">{job.period}</span>
              </div>
              <p>{job.description}</p>
              <ul className="resume__bullets">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="resume__tech">
                <strong>{t.tech}:</strong> {job.tech.join(", ")}
              </p>
            </div>
          ))}
        </section>

        <section className="doc-section">
          <h2 className="doc-section__title">{t.education}</h2>
          {resume.education.map((education) => (
            <div key={education.title} className="resume__entry">
              <div className="resume__entry-head">
                <h3>
                  {education.title}
                  {education.school && <span className="doc-muted">, {education.school}</span>}
                </h3>
                {education.period && <span className="resume__period">{education.period}</span>}
              </div>
              <p>{education.description}</p>
            </div>
          ))}
        </section>

        <section className="doc-section">
          <h2 className="doc-section__title">{t.skills}</h2>
          <dl className="resume__skills">
            {resume.skills.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="doc-section">
          <h2 className="doc-section__title">{t.projects}</h2>
          {resume.projects.map((project) => (
            <div key={project.title} className="resume__entry">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="resume__tech">
                <strong>{t.tech}:</strong> {project.tech.join(", ")}
              </p>
            </div>
          ))}
        </section>

        <div className="resume__columns">
          <section className="doc-section">
            <h2 className="doc-section__title">{t.strengths}</h2>
            <ul className="resume__bullets">
              {resume.strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </section>

          <section className="doc-section">
            <h2 className="doc-section__title">{t.languages}</h2>
            <dl className="resume__skills">
              {resume.languages.map((language) => (
                <div key={language.name}>
                  <dt>{language.name}</dt>
                  <dd>{language.level}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>
    </div>
  );
};

export default Resume;
