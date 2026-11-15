import { resume } from "../../data/resume";
import "../../styles/document.scss";
import "./resume.scss";

const Resume = () => {
  return (
    <div className="doc-page">
      <div className="doc-toolbar">
        <p>CV – {resume.name}</p>
        <button type="button" onClick={() => window.print()}>
          Skriv ut / spara som PDF
        </button>
      </div>

      <article className="doc resume">
        <header className="resume__head">
          <h1 className="resume__name">{resume.name}</h1>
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
          <h2 className="doc-section__title">Profil</h2>
          {resume.profile.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="doc-section">
          <h2 className="doc-section__title">Arbetslivserfarenhet</h2>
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
                <strong>Tekniker:</strong> {job.tech.join(", ")}
              </p>
            </div>
          ))}
        </section>

        <section className="doc-section">
          <h2 className="doc-section__title">Utbildning</h2>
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
          <h2 className="doc-section__title">Kompetenser</h2>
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
          <h2 className="doc-section__title">Egna projekt</h2>
          {resume.projects.map((project) => (
            <div key={project.title} className="resume__entry">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="resume__tech">
                <strong>Tekniker:</strong> {project.tech.join(", ")}
              </p>
            </div>
          ))}
        </section>

        <div className="resume__columns">
          <section className="doc-section">
            <h2 className="doc-section__title">Styrkor</h2>
            <ul className="resume__bullets">
              {resume.strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </section>

          <section className="doc-section">
            <h2 className="doc-section__title">Språk</h2>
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
