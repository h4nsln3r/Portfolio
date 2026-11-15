import { Suspense, lazy } from "react";
import { useSpaceScroll } from "../../hooks/useSpaceScroll";
import "./start.scss";

const SolarSystem = lazy(() => import("../../components/SolarSystem"));

const featuredProjects = [
  {
    title: "Retro Commerce",
    category: "E-handel",
    description:
      "Konceptshop med tydlig CTA, smart filtrering och tydligt checkout-flow.",
  },
  {
    title: "Pulse Dashboard",
    category: "SaaS",
    description:
      "Datadriven dashboardsida med mjuka overganger och fokuserad visual hierarchy.",
  },
  {
    title: "North Studio",
    category: "Brand Site",
    description:
      "One-page storytelling med stora bilder, smooth scroll och tydligt varumarkesuttryck.",
  },
];

const Start = () => {
  const rootRef = useSpaceScroll();

  return (
    <div className="start-page" ref={rootRef}>
      <Suspense fallback={<div className="solar-placeholder" aria-hidden />}>
        <SolarSystem />
      </Suspense>

      <section id="work" className="section" data-space-section>
        <h2 data-space-title>Utvalda projekt</h2>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <article key={project.title} className="project-card" data-space-item>
              <p className="project-card__category">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section section--narrow" data-space-section>
        <h2 data-space-title>Om mig</h2>
        <p data-space-item>
          Jag designar och utvecklar digitala upplevelser med fokus pa tydlighet,
          personlighet och prestanda. Den har versionen anvander testdata, sa vi
          kan fylla pa med ditt riktiga innehall steg for steg.
        </p>
      </section>

      <section id="contact" className="section section--narrow" data-space-section>
        <h2 data-space-title>Kontakt</h2>
        <p data-space-item>
          Vill du boka ett mote eller diskutera uppdrag? Skicka ett mail sa
          aterkopplar jag snabbt.
        </p>
        <a
          className="hero__cta hero__cta--ghost"
          href="mailto:hannes.linner@gmail.com"
          data-space-item
        >
          Skriv till mig
        </a>
      </section>
    </div>
  );
};

export default Start;
