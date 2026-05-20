import { useCvAnimations } from "../../hooks/useCvAnimations";
import portrait from "../../assets/portrait.jfif";
import "./cv.scss";

const TECH = [
  "React", "TypeScript", "Next.js", "Redux", "SCSS", "Optimizely",
  ".NET", "GA4", "GTM", "Adyen", "Klarna", "Supabase", "Cookiebot",
  "React", "TypeScript", "Next.js", "Redux", "SCSS", "Optimizely",
  ".NET", "GA4", "GTM", "Adyen", "Klarna", "Supabase", "Cookiebot",
];

const CV = () => {
  const rootRef = useCvAnimations();

  return (
    <div className="cv" ref={rootRef}>

      {/* ── HERO ── */}
      <section className="cv-hero">
        <div className="cv-hero__layout">
          <div className="cv-hero__content">
            <span className="cv-hero__eyebrow" data-hero-reveal>Curriculum Vitae · 2026</span>
            <h1 className="cv-hero__name" data-hero-reveal>
              Hannes<br />
              <em>Linnér</em>
            </h1>
            <div className="cv-hero__sub" data-hero-reveal>
              <span className="cv-hero__role">Senior Frontend Developer</span>
              <span className="cv-hero__sep">·</span>
              <span className="cv-hero__location">
                <span className="cv-hero__pulse" aria-hidden="true" />
                Malmö, Sweden
              </span>
            </div>
            <div className="cv-hero__contacts" data-hero-reveal>
              <a href="#" className="cv-pill">LinkedIn ↗</a>
              <a href="#" className="cv-pill">GitHub ↗</a>
              <a href="mailto:" className="cv-pill">[Add Email]</a>
              <span className="cv-pill cv-pill--ghost">[Add Phone]</span>
            </div>
          </div>
          <div className="cv-hero__portrait-wrap" data-hero-reveal>
            <div className="cv-hero__portrait-ring" aria-hidden="true" />
            <img
              src={portrait}
              alt="Hannes Linnér"
              className="cv-hero__portrait"
              width={220}
              height={220}
            />
          </div>
        </div>
        <div className="cv-hero__rule" data-hero-reveal />
      </section>

      {/* ── SUMMARY ── */}
      <section className="cv-manifesto" data-reveal>
        <span className="cv-label">01 · Profil</span>
        <h2 className="cv-manifesto__headline">
          <span>Nästan 6 år på</span>
          <span>Biltemas digitala</span>
          <em>plattformar.</em>
        </h2>
        <div className="cv-manifesto__body">
          <p>
            Senior Frontend Developer med djup erfarenhet av storskalig e-handel, frontend-arkitektur,
            analytics och kundvända system — byggda med React, TypeScript, Next.js och Optimizely.
          </p>
          <p>
            Stark bakgrund inom betalningsintegrationer (Adyen, Klarna, Qliro, Resurs Bank),
            GTM/GA4-implementationer och modernisering av .NET-system till headless-arkitektur.
            Drivs av att skapa gränssnitt som kombinerar användbarhet, affärsvärde och teknisk kvalitet.
          </p>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section className="cv-exp" data-reveal>
        <span className="cv-label">02 · Erfarenhet</span>
        <div className="cv-exp__card">
          <div className="cv-exp__head">
            <div>
              <h2 className="cv-exp__title">Senior Frontend Developer</h2>
              <p className="cv-exp__company">Biltema</p>
            </div>
            <span className="cv-exp__period">2020 – Nu</span>
          </div>
          <p className="cv-exp__intro">
            Avancerade från Junior till Senior och drev flertalet affärskritiska projekt inom
            Biltemas digitala plattformar — e-handelsflöden, analytics och modernisering av legacy .NET
            till moderna headless-arkitekturer.
          </p>
          <ul className="cv-exp__list">
            <li>Deltog i utvecklingen av Biltemas "Pay &amp; Collect"-lösning.</li>
            <li>Drev kärndelar av e-handelsplattformen: produktsidor, varukorg, kassa och betalflöden.</li>
            <li>Jobbade extensivt i Optimizely (fd. Episerver) kopplat till Biltemas webbplattform.</li>
            <li>Integrerade betalningslösningar: Adyen, Klarna, Qliro och Resurs Bank.</li>
            <li>Byggde frontendapplikationer med React, TypeScript, Redux och Next.js.</li>
            <li>Hanterade legacy .NET/CSHTML och moderna headless-arkitekturer parallellt.</li>
            <li>Implementerade tracking via GTM och GA4, inkl. e-handelsspårning och Cookiebot consent.</li>
            <li>Bidrog till SEO-förbättringar och frontend-optimeringar.</li>
            <li>Designade Biltemas kundterminal för EloView-skärmar med touch-gränssnitt.</li>
            <li>Samarbetade tätt med designers, backend, stakeholders och POs i agila team.</li>
          </ul>
          <div className="cv-exp__tech">
            {["React", "TypeScript", "Redux", "Next.js", "Optimizely", ".NET", "CSHTML", "SCSS",
              "GA4", "GTM", "Cookiebot", "Adyen", "Klarna", "Qliro", "Resurs Bank"].map((t) => (
              <span key={t} className="cv-tag">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="cv-skills" data-reveal>
        <span className="cv-label">03 · Kompetenser</span>
        <div className="cv-skills__grid">
          {[
            { title: "Frontend Development", items: ["React", "TypeScript", "JavaScript", "Next.js", "Redux", "HTML5", "CSS3", "Sass/SCSS"] },
            { title: "CMS & Plattformar", items: ["Optimizely/Episerver", ".NET", "CSHTML", "Headless"] },
            { title: "Analytics & Tracking", items: ["GA4", "GTM", "Cookiebot", "SEO", "Consent management", "Enhanced ecommerce"] },
            { title: "Betalningslösningar", items: ["Adyen", "Klarna", "Qliro", "Resurs Bank"] },
            { title: "Övrigt", items: ["Supabase", "Python", "Agile", "UX / Interaction Design", "Responsive design"] },
          ].map((group) => (
            <div key={group.title} className="cv-skills__card">
              <h3 className="cv-skills__cat">{group.title}</h3>
              <ul className="cv-skills__list">
                {group.items.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── TECH MARQUEE ── */}
      <div className="cv-marquee" aria-hidden="true">
        <div className="cv-marquee__track">
          {TECH.map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      {/* ── EDUCATION ── */}
      <section className="cv-edu" data-reveal>
        <span className="cv-label">04 · Utbildning</span>
        <div className="cv-edu__body">
          <h2 className="cv-edu__title">Informationsarkitektur</h2>
          <p className="cv-edu__text">
            Utbildning med fokus på interaktionsdesign, UX, frontendprogrammering, användbarhet
            och logisk gränssnittsdesign. Programmet inkluderade även Python-kurser.
          </p>
          <div className="cv-edu__tags">
            {["Interaction Design", "UX", "Frontend", "Usability", "Python"].map((t) => (
              <span key={t} className="cv-tag cv-tag--ghost">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="cv-projects" data-reveal>
        <span className="cv-label">05 · Personliga projekt</span>
        <ul className="cv-projects__list">
          <li className="cv-projects__card">
            <div className="cv-projects__card-top">
              <h3>Disc Golf Platform</h3>
              <span className="cv-projects__arrow">↗</span>
            </div>
            <p>
              Personlig discgolfplattform byggd med fokus på modern frontendarkitektur,
              användbarhet och skalbara utvecklingsflöden.
            </p>
            <div className="cv-projects__tags">
              {["Next.js", "TypeScript", "Supabase"].map((t) => (
                <span key={t} className="cv-tag">{t}</span>
              ))}
            </div>
          </li>
          <li className="cv-projects__card">
            <div className="cv-projects__card-top">
              <h3>Musik &amp; Kreativa projekt</h3>
            </div>
            <p>
              Aktiv musiker i två band i Malmö. Ansvarar för bandets webbplatser och
              hela den digitala närvaron.
            </p>
            <div className="cv-projects__tags">
              {["React", "TypeScript"].map((t) => (
                <span key={t} className="cv-tag cv-tag--ghost">{t}</span>
              ))}
            </div>
          </li>
        </ul>
      </section>

      {/* ── STRENGTHS + LANGUAGES ── */}
      <section className="cv-bottom" data-reveal>
        <div className="cv-strengths">
          <span className="cv-label">06 · Styrkor</span>
          <ul>
            {[
              "Stark frontend- och UX-mindset",
              "Stor e-handelsplattform-erfarenhet",
              "Analytics & tracking i fingrarna",
              "Problemlösningsorienterad",
              "Självgående och ansvarstagande",
              "Erfaren i agil produktutveckling",
              "Bro mellan teknik och affär",
              "Passionerad för intuitiva upplevelser",
            ].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="cv-langs">
          <span className="cv-label">07 · Språk</span>
          <div className="cv-langs__item">
            <div className="cv-langs__row">
              <span className="cv-langs__name">Svenska</span>
              <span className="cv-langs__level">Modersmål</span>
            </div>
            <div className="cv-langs__bar"><span style={{ width: "100%" }} /></div>
          </div>
          <div className="cv-langs__item">
            <div className="cv-langs__row">
              <span className="cv-langs__name">Engelska</span>
              <span className="cv-langs__level">Professionell nivå</span>
            </div>
            <div className="cv-langs__bar"><span style={{ width: "85%" }} /></div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default CV;
