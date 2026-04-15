import { useEffect, useState } from "react";
import "./start.scss";

const heroSlides = [
  {
    title: "Frontend Developer",
    subtitle: "Bygger snabba upplevelser med wow-kansla.",
  },
  {
    title: "UX/UI Fokus",
    subtitle: "Retro-kansla kombinerat med modern precision.",
  },
  {
    title: "Kreativ Problemlosare",
    subtitle: "Tar ide till klickbar produkt med tydlig riktning.",
  },
];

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
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -10% 0px" }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="start-page">
      <section className="hero" data-reveal>
        <div className="hero__text">
          <p className="hero__kicker">UX/UI + Frontend</p>
          <h2>{heroSlides[activeSlide].title}</h2>
          <p>{heroSlides[activeSlide].subtitle}</p>
          <a className="hero__cta" href="#work">
            Se mina projekt
          </a>
        </div>
        <div className="hero__frames" aria-hidden>
          {heroSlides.map((slide, index) => (
            <article
              key={slide.title}
              className={`hero__frame ${index === activeSlide ? "active" : ""}`}
            >
              <h3>{slide.title}</h3>
              <p>{slide.subtitle}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="section" data-reveal>
        <h2>Utvalda projekt</h2>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <article key={project.title} className="project-card">
              <p className="project-card__category">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section section--narrow" data-reveal>
        <h2>Om mig</h2>
        <p>
          Jag designar och utvecklar digitala upplevelser med fokus pa tydlighet,
          personlighet och prestanda. Den har versionen anvander testdata, sa vi
          kan fylla pa med ditt riktiga innehall steg for steg.
        </p>
      </section>

      <section id="contact" className="section section--narrow" data-reveal>
        <h2>Kontakt</h2>
        <p>
          Vill du boka ett mote eller diskutera uppdrag? Skicka ett mail sa
          aterkopplar jag snabbt.
        </p>
        <a className="hero__cta hero__cta--ghost" href="mailto:hannes.linner@gmail.com">
          Skriv till mig
        </a>
      </section>
    </div>
  );
};

export default Start;
