import { PROJECTS } from '../../config/projects'
import './Projects.scss'

export function Projects() {
  return (
    <section id="projects" className="projects" aria-label="Utvalda projekt">
      <div className="projects__intro" data-reveal>
        <p className="projects__label">Arbeten</p>
        <h2>Projekt i produktion</h2>
        <p>
          Ett urval av sajter och appar jag byggt — från medlemskap och data i Supabase till
          bandidentitet på webben.
        </p>
      </div>
      <ul className="projects__list">
        {PROJECTS.map((project) => (
          <li key={project.url} className="projects__card" data-reveal>
            <a className="projects__link" href={project.url} target="_blank" rel="noreferrer">
              <span className="projects__card-top">
                <h3>{project.title}</h3>
                <span className="projects__arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
              <p className="projects__desc">{project.description}</p>
              <ul className="projects__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span className="projects__url">{new URL(project.url).hostname}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
