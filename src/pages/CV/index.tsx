import { useCvAnimations } from "../../hooks/useCvAnimations";
import { useLang, type Lang } from "../../i18n/language";
import portrait from "../../assets/portrait.jpg";
import "./cv.scss";

const TECH = [
  "React", "TypeScript", "Next.js", "Redux", "SCSS", "Optimizely",
  ".NET", "GA4", "GTM", "Adyen", "Klarna", "Supabase",
  "React", "TypeScript", "Next.js", "Redux", "SCSS", "Optimizely",
  ".NET", "GA4", "GTM", "Adyen", "Klarna", "Supabase",
];

const EXPERIENCE_TECH = [
  "React", "TypeScript", "Redux", "Next.js", "Optimizely", ".NET", "CSHTML", "SCSS",
  "GA4", "GTM", "Adyen", "Klarna", "Qliro", "Resurs Bank",
];

type ProfileCopy = {
  location: string;
  labels: {
    profile: string;
    experience: string;
    skills: string;
    education: string;
    projects: string;
    strengths: string;
    languages: string;
  };
  headline: [string, string, string];
  summary: [string, string];
  period: string;
  experienceIntro: string;
  experience: string[];
  skills: { title: string; items: string[] }[];
  educationTitle: string;
  educationText: string;
  educationTags: string[];
  projects: { title: string; text: string; tech: string[]; ghost?: boolean; link?: boolean }[];
  strengths: string[];
  languages: { name: string; level: string; width: string }[];
};

const copy: Record<Lang, ProfileCopy> = {
  sv: {
    location: "Malmö, Sverige",
    labels: {
      profile: "01 · Profil",
      experience: "02 · Erfarenhet",
      skills: "03 · Kompetenser",
      education: "04 · Utbildning",
      projects: "05 · Personliga projekt",
      strengths: "06 · Styrkor",
      languages: "07 · Språk",
    },
    headline: ["Nästan 6 år på", "Biltemas digitala", "plattformar."],
    summary: [
      "Senior Frontend Developer med djup erfarenhet av storskalig e-handel, frontend-arkitektur, analytics och kundvända system — byggda med React, TypeScript, Next.js och Optimizely.",
      "Stark bakgrund inom betalningsintegrationer (Adyen, Klarna, Qliro, Resurs Bank), GTM/GA4-implementationer och modernisering av .NET-system till headless-arkitektur. Drivs av att skapa gränssnitt som kombinerar användbarhet, affärsvärde och teknisk kvalitet.",
    ],
    period: "2020 – Nu",
    experienceIntro:
      "Avancerade från Junior till Senior och drev flertalet affärskritiska projekt inom Biltemas digitala plattformar — e-handelsflöden, analytics och modernisering av legacy .NET till moderna headless-arkitekturer.",
    experience: [
      "Deltog i utvecklingen av Biltemas \"Pay & Collect\"-lösning.",
      "Drev kärndelar av e-handelsplattformen: produktsidor, varukorg, kassa och betalflöden.",
      "Jobbade extensivt i Optimizely (fd. Episerver) kopplat till Biltemas webbplattform.",
      "Integrerade betalningslösningar: Adyen, Klarna, Qliro och Resurs Bank.",
      "Byggde frontendapplikationer med React, TypeScript, Redux och Next.js.",
      "Hanterade legacy .NET/CSHTML och moderna headless-arkitekturer parallellt.",
      "Implementerade tracking via GTM och GA4, inkl. e-handelsspårning och en egen consent-lösning för att följa lagkraven.",
      "Har på senare tid arbetat med tillgänglighetskraven.",
      "Bidrog till SEO-förbättringar och frontend-optimeringar.",
      "Designade HittaLätt (FindEasy) för touchskärmarna i butik, och Biltemas mobilapp.",
      "Samarbetade tätt med designers, backend, stakeholders och POs i agila team.",
    ],
    skills: [
      { title: "Frontend Development", items: ["React", "TypeScript", "JavaScript", "Next.js", "Redux", "HTML5", "CSS3", "Sass/SCSS"] },
      { title: "CMS & Plattformar", items: ["Optimizely/Episerver", ".NET", "CSHTML", "Headless"] },
      { title: "Analytics & Tracking", items: ["GA4", "GTM", "SEO", "Consent", "Enhanced ecommerce"] },
      { title: "Betalningslösningar", items: ["Adyen", "Klarna", "Qliro", "Resurs Bank"] },
      { title: "Övrigt", items: ["Supabase", "Python", "Agile", "UX / Interaction Design", "Responsive design", "Tillgänglighet"] },
    ],
    educationTitle: "Informationsarkitektur",
    educationText:
      "Utbildning med fokus på interaktionsdesign, UX, frontendprogrammering, användbarhet och logisk gränssnittsdesign. Programmet inkluderade även Python-kurser.",
    educationTags: ["Interaktionsdesign", "UX", "Frontend", "Användbarhet", "Python"],
    projects: [
      {
        title: "Discgolfplattform",
        text: "Personlig discgolfplattform byggd med fokus på modern frontendarkitektur, användbarhet och skalbara utvecklingsflöden.",
        tech: ["Next.js", "TypeScript", "Supabase"],
        link: true,
      },
      {
        title: "Musik & kreativa projekt",
        text: "Aktiv musiker i två band i Malmö. Ansvarar för bandens webbplatser och hela den digitala närvaron.",
        tech: ["React", "TypeScript"],
        ghost: true,
      },
    ],
    strengths: [
      "Stark frontend- och UX-mindset",
      "Stor e-handelsplattform-erfarenhet",
      "Analytics & tracking i fingrarna",
      "Problemlösningsorienterad",
      "Självgående och ansvarstagande",
      "Erfaren i agil produktutveckling",
      "Bro mellan teknik och affär",
      "Passionerad för intuitiva upplevelser",
    ],
    languages: [
      { name: "Svenska", level: "Modersmål", width: "100%" },
      { name: "Engelska", level: "Professionell nivå", width: "85%" },
    ],
  },
  en: {
    location: "Malmö, Sweden",
    labels: {
      profile: "01 · Profile",
      experience: "02 · Experience",
      skills: "03 · Skills",
      education: "04 · Education",
      projects: "05 · Personal projects",
      strengths: "06 · Strengths",
      languages: "07 · Languages",
    },
    headline: ["Almost 6 years on", "Biltema's digital", "platforms."],
    summary: [
      "Senior Frontend Developer with deep experience in large-scale e-commerce, frontend architecture, analytics and customer-facing systems — built with React, TypeScript, Next.js and Optimizely.",
      "Strong background in payment integrations (Adyen, Klarna, Qliro, Resurs Bank), GTM/GA4 implementations and modernising .NET systems into headless architecture. Driven by creating interfaces that combine usability, business value and technical quality.",
    ],
    period: "2020 – Present",
    experienceIntro:
      "Advanced from Junior to Senior and drove several business-critical projects on Biltema's digital platforms — e-commerce flows, analytics and modernising legacy .NET into modern headless architectures.",
    experience: [
      "Took part in developing Biltema's \"Pay & Collect\" solution.",
      "Drove core parts of the e-commerce platform: product pages, cart, checkout and payment flows.",
      "Worked extensively in Optimizely (formerly Episerver) connected to Biltema's web platform.",
      "Integrated payment solutions: Adyen, Klarna, Qliro and Resurs Bank.",
      "Built frontend applications with React, TypeScript, Redux and Next.js.",
      "Handled legacy .NET/CSHTML and modern headless architectures in parallel.",
      "Implemented tracking via GTM and GA4, incl. e-commerce tracking and a custom consent solution to meet legal requirements.",
      "Recently working with accessibility requirements.",
      "Contributed to SEO improvements and frontend optimisations.",
      "Designed HittaLätt (FindEasy) for the in-store touch screens, and Biltema's mobile app.",
      "Worked closely with designers, backend, stakeholders and POs in agile teams.",
    ],
    skills: [
      { title: "Frontend Development", items: ["React", "TypeScript", "JavaScript", "Next.js", "Redux", "HTML5", "CSS3", "Sass/SCSS"] },
      { title: "CMS & Platforms", items: ["Optimizely/Episerver", ".NET", "CSHTML", "Headless"] },
      { title: "Analytics & Tracking", items: ["GA4", "GTM", "SEO", "Consent", "Enhanced ecommerce"] },
      { title: "Payment Solutions", items: ["Adyen", "Klarna", "Qliro", "Resurs Bank"] },
      { title: "Other", items: ["Supabase", "Python", "Agile", "UX / Interaction Design", "Responsive design", "Accessibility"] },
    ],
    educationTitle: "Information Architecture",
    educationText:
      "Education focused on interaction design, UX, frontend programming, usability and logical interface design. The programme also included Python courses.",
    educationTags: ["Interaction Design", "UX", "Frontend", "Usability", "Python"],
    projects: [
      {
        title: "Disc Golf Platform",
        text: "Personal disc golf platform built with a focus on modern frontend architecture, usability and scalable development workflows.",
        tech: ["Next.js", "TypeScript", "Supabase"],
        link: true,
      },
      {
        title: "Music & Creative Projects",
        text: "Active musician in two bands in Malmö. Responsible for the bands' websites and their entire digital presence.",
        tech: ["React", "TypeScript"],
        ghost: true,
      },
    ],
    strengths: [
      "Strong frontend and UX mindset",
      "Extensive e-commerce platform experience",
      "Analytics & tracking at my fingertips",
      "Problem-solving oriented",
      "Self-driven and takes ownership",
      "Experienced in agile product development",
      "Bridge between tech and business",
      "Passionate about intuitive experiences",
    ],
    languages: [
      { name: "Swedish", level: "Native", width: "100%" },
      { name: "English", level: "Professional proficiency", width: "85%" },
    ],
  },
};

const CV = () => {
  const rootRef = useCvAnimations();
  const t = copy[useLang().lang];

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
                {t.location}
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
        <span className="cv-label">{t.labels.profile}</span>
        <h2 className="cv-manifesto__headline">
          <span>{t.headline[0]}</span>
          <span>{t.headline[1]}</span>
          <em>{t.headline[2]}</em>
        </h2>
        <div className="cv-manifesto__body">
          {t.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section className="cv-exp" data-reveal>
        <span className="cv-label">{t.labels.experience}</span>
        <div className="cv-exp__card">
          <div className="cv-exp__head">
            <div>
              <h2 className="cv-exp__title">Senior Frontend Developer</h2>
              <p className="cv-exp__company">Biltema</p>
            </div>
            <span className="cv-exp__period">{t.period}</span>
          </div>
          <p className="cv-exp__intro">{t.experienceIntro}</p>
          <ul className="cv-exp__list">
            {t.experience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="cv-exp__tech">
            {EXPERIENCE_TECH.map((tech) => (
              <span key={tech} className="cv-tag">{tech}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="cv-skills" data-reveal>
        <span className="cv-label">{t.labels.skills}</span>
        <div className="cv-skills__grid">
          {t.skills.map((group) => (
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
          {TECH.map((tech, i) => <span key={i}>{tech}</span>)}
        </div>
      </div>

      {/* ── EDUCATION ── */}
      <section className="cv-edu" data-reveal>
        <span className="cv-label">{t.labels.education}</span>
        <div className="cv-edu__body">
          <h2 className="cv-edu__title">{t.educationTitle}</h2>
          <p className="cv-edu__text">{t.educationText}</p>
          <div className="cv-edu__tags">
            {t.educationTags.map((tag) => (
              <span key={tag} className="cv-tag cv-tag--ghost">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="cv-projects" data-reveal>
        <span className="cv-label">{t.labels.projects}</span>
        <ul className="cv-projects__list">
          {t.projects.map((project) => (
            <li key={project.title} className="cv-projects__card">
              <div className="cv-projects__card-top">
                <h3>{project.title}</h3>
                {project.link && <span className="cv-projects__arrow">↗</span>}
              </div>
              <p>{project.text}</p>
              <div className="cv-projects__tags">
                {project.tech.map((tech) => (
                  <span key={tech} className={`cv-tag ${project.ghost ? "cv-tag--ghost" : ""}`}>
                    {tech}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── STRENGTHS + LANGUAGES ── */}
      <section className="cv-bottom" data-reveal>
        <div className="cv-strengths">
          <span className="cv-label">{t.labels.strengths}</span>
          <ul>
            {t.strengths.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="cv-langs">
          <span className="cv-label">{t.labels.languages}</span>
          {t.languages.map((language) => (
            <div key={language.name} className="cv-langs__item">
              <div className="cv-langs__row">
                <span className="cv-langs__name">{language.name}</span>
                <span className="cv-langs__level">{language.level}</span>
              </div>
              <div className="cv-langs__bar"><span style={{ width: language.width }} /></div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default CV;
