import type { IconType } from "react-icons";
import {
  FaEnvelope,
  FaFileAlt,
  FaGithub,
  FaLinkedin,
  FaRocket,
  FaUserAstronaut,
  FaWater,
} from "react-icons/fa";
import type { Lang } from "../../i18n/language";

export type SurfaceType = "rocky" | "gas" | "ocean" | "alpine";

export type BodyLink = {
  label: string;
  href: string;
  icon?: IconType;
  internal?: boolean;
};

export type Project = {
  name: string;
  description: string;
  tech: string[];
  repo: string;
  live?: string;
};

export type CelestialBody = {
  id: string;
  name: string;
  /** Short classification, e.g. "Planet · Kontakt". */
  kind: string;
  tagline: string;
  icon: IconType;
  colors: [string, string, string];
  glow: string;
  description: string;
  /** One short sentence shown in the hover readout. */
  teaser: string;
  facts: { label: string; value: string }[];
  links: BodyLink[];
  projects?: Project[];
  /** Special destination — underwater experience instead of the normal panel. */
  underwater?: boolean;
  /** Climate theme used for the landing background. */
  climate: "dusk" | "nebula" | "ice" | "ocean" | "alpine";
};

export type Planet = CelestialBody & {
  orbitRadius: number;
  size: number;
  speed: number;
  phase: number;
  tilt: number;
  surface: SurfaceType;
  rings?: boolean;
  moon?: boolean;
};

type PlanetText = Pick<
  CelestialBody,
  "name" | "kind" | "tagline" | "description" | "teaser" | "facts" | "links"
>;

const contactLinks = {
  mail: {
    label: "hannes.linner@gmail.com",
    href: "mailto:hannes.linner@gmail.com",
    icon: FaEnvelope,
  },
  github: { label: "GitHub", href: "https://github.com/h4nsln3r", icon: FaGithub },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hannes-linn%C3%A9r-6724a0151/",
    icon: FaLinkedin,
  },
} satisfies Record<string, BodyLink>;

/** Hoverable but not clickable. */
export const sun = {
  id: "sun",
  colors: ["#ffb347", "#ff6a00", "#fff1c1"] as [string, string, string],
  glow: "#ffb347",
};

export const sunText: Record<Lang, { name: string; teaser: string }> = {
  sv: { name: "Solen", teaser: "Här kan man inte landa – det är för varmt!" },
  en: { name: "The Sun", teaser: "You can't land here – it's way too hot!" },
};

const projectBase = [
  {
    name: "discgoweb",
    tech: ["Next.js", "TypeScript", "Supabase"],
    repo: "https://github.com/h4nsln3r/discgoweb",
  },
  {
    name: "totes",
    tech: ["TypeScript", "React", "SCSS"],
    repo: "https://github.com/h4nsln3r/totes",
    live: "https://h4nsln3r.github.io/totes/",
  },
  {
    name: "bojeng",
    tech: ["TypeScript", "React"],
    repo: "https://github.com/h4nsln3r/bojeng",
  },
  {
    name: "little-drive",
    tech: ["C++", "JUCE"],
    repo: "https://github.com/h4nsln3r/little-drive",
  },
  {
    name: "hawaii",
    tech: ["TypeScript", "React"],
    repo: "https://github.com/h4nsln3r/hawaii",
  },
];

const projectDescriptions: Record<Lang, Record<string, string>> = {
  sv: {
    discgoweb:
      "Discgolfplattform med banor, rundor och statistik. Byggd för att vara snabb att använda ute på banan.",
    totes: "Webbplats för bandet totes — musik, spelningar och allt däremellan.",
    bojeng: "Bandsida för Bojeng med fokus på ljud, visuellt uttryck och bokningar.",
    "little-drive": "Litet JUCE-ljudplugin med pitch, formant och drive.",
    hawaii: "E-handelskoncept med tydligt checkout-flöde och modern frontendstack.",
  },
  en: {
    discgoweb:
      "Disc golf platform with courses, rounds and stats. Built to be quick to use out on the course.",
    totes: "Website for the band totes — music, gigs and everything in between.",
    bojeng: "Band site for Bojeng focused on sound, visual expression and bookings.",
    "little-drive": "Small JUCE audio plugin with pitch, formant and drive.",
    hawaii: "E-commerce concept with a clear checkout flow and a modern frontend stack.",
  },
};

const getProjects = (lang: Lang): Project[] =>
  projectBase.map((project) => ({
    ...project,
    description: projectDescriptions[lang][project.name],
  }));

const planetText: Record<Lang, Record<string, PlanetText>> = {
  sv: {
    about: {
      name: "Om mig",
      kind: "Planet · Hembas",
      tagline: "Senior Frontend Developer · Malmö",
      description:
        "Nästan sex år på Biltema där jag gått från junior till senior. Jag bygger e-handel, checkout-flöden och betalintegrationer, och bryr mig om att gränssnitt ska kännas självklara. På kvällarna spelar jag i två band.",
      teaser: "En planet om vem jag är",
      facts: [
        { label: "Erfarenhet", value: "6 år" },
        { label: "Stack", value: "React · TS · Next.js" },
        { label: "Fokus", value: "UX & e-handel" },
      ],
      links: [
        { label: "Min profil", href: "/profil", icon: FaUserAstronaut, internal: true },
        contactLinks.mail,
        contactLinks.github,
        contactLinks.linkedin,
      ],
    },
    projects: {
      name: "Projekt",
      kind: "Planet · Arkiv",
      tagline: "En blå fjällmålning av saker jag byggt",
      description:
        "Å som rinner till en sjö, skog och blå fjäll. Klicka på en topp för att zooma dit och läsa om projektet.",
      teaser: "En planet med saker som jag byggt",
      facts: [
        { label: "Repon", value: "12 publika" },
        { label: "Mest", value: "TypeScript" },
      ],
      links: [contactLinks.github],
    },
    cv: {
      name: "CV",
      kind: "Planet · Dokument",
      tagline: "Hela historien",
      description:
        "Erfarenhet, tekniker och utbildning samlat på ett ställe, plus ett personligt brev.",
      teaser: "En planet med mitt CV och personliga brev",
      facts: [
        { label: "Frontend", value: "React · TS" },
        { label: "Betalning", value: "Adyen · Klarna" },
        { label: "Analys", value: "GA4 · GTM" },
      ],
      links: [
        { label: "Läs CV:t", href: "/cv", icon: FaFileAlt, internal: true },
        { label: "Personligt brev", href: "/brev", icon: FaEnvelope, internal: true },
      ],
    },
    abyss: {
      name: "Abyss",
      kind: "Planet · Okänd",
      tagline: "Signalen är förvrängd",
      description:
        "En het blå värld där ytan inte är mark utan vatten. Dyk igenom spegeln och se vad som finns under.",
      teaser: "En okänd vattenvärld – vad finns under ytan?",
      facts: [
        { label: "Typ", value: "Oceanvärld" },
        { label: "Temperatur", value: "Het blå" },
        { label: "Status", value: "Okänd" },
      ],
      links: [],
    },
  },
  en: {
    about: {
      name: "About me",
      kind: "Planet · Home base",
      tagline: "Senior Frontend Developer · Malmö",
      description:
        "Almost six years at Biltema, where I grew from junior to senior. I build e-commerce, checkout flows and payment integrations, and I care about interfaces feeling obvious. In the evenings I play in two bands.",
      teaser: "A planet about who I am",
      facts: [
        { label: "Experience", value: "6 years" },
        { label: "Stack", value: "React · TS · Next.js" },
        { label: "Focus", value: "UX & e-commerce" },
      ],
      links: [
        { label: "My profile", href: "/profil", icon: FaUserAstronaut, internal: true },
        contactLinks.mail,
        contactLinks.github,
        contactLinks.linkedin,
      ],
    },
    projects: {
      name: "Projects",
      kind: "Planet · Archive",
      tagline: "A blue mountain painting of things I've built",
      description:
        "A stream feeding a lake, forest and blue mountains. Click a peak to zoom in and read about the project.",
      teaser: "A planet with things I've built",
      facts: [
        { label: "Repos", value: "12 public" },
        { label: "Mostly", value: "TypeScript" },
      ],
      links: [contactLinks.github],
    },
    cv: {
      name: "CV",
      kind: "Planet · Documents",
      tagline: "The whole story",
      description:
        "Experience, tech and education in one place, plus a cover letter.",
      teaser: "A planet with my CV and cover letter",
      facts: [
        { label: "Frontend", value: "React · TS" },
        { label: "Payments", value: "Adyen · Klarna" },
        { label: "Analytics", value: "GA4 · GTM" },
      ],
      links: [
        { label: "Read the CV", href: "/cv", icon: FaFileAlt, internal: true },
        { label: "Cover letter", href: "/brev", icon: FaEnvelope, internal: true },
      ],
    },
    abyss: {
      name: "Abyss",
      kind: "Planet · Unknown",
      tagline: "The signal is distorted",
      description:
        "A hot blue world where the surface isn't ground but water. Dive through the mirror and see what lies beneath.",
      teaser: "An unknown water world – what lies beneath the surface?",
      facts: [
        { label: "Type", value: "Ocean world" },
        { label: "Temperature", value: "Hot blue" },
        { label: "Status", value: "Unknown" },
      ],
      links: [],
    },
  },
};

type PlanetBase = Omit<Planet, keyof PlanetText | "projects">;

const planetBase: PlanetBase[] = [
  {
    id: "about",
    icon: FaUserAstronaut,
    colors: ["#ff7ac6", "#7a1f5c", "#ffd1ec"],
    glow: "#ff7ac6",
    climate: "dusk",
    orbitRadius: 4.4,
    size: 0.52,
    speed: 0.32,
    phase: 0.8,
    tilt: 0.06,
    surface: "rocky",
  },
  {
    id: "projects",
    icon: FaRocket,
    colors: ["#3c8f4e", "#14321c", "#f4f7fb"],
    glow: "#d5efe0",
    climate: "alpine",
    orbitRadius: 7.0,
    size: 0.48,
    speed: 0.2,
    phase: 3.4,
    tilt: 0.05,
    surface: "alpine",
    moon: true,
  },
  {
    id: "cv",
    icon: FaFileAlt,
    colors: ["#8af3ff", "#0b4a5a", "#ffe3a3"],
    glow: "#8af3ff",
    climate: "ice",
    orbitRadius: 11.2,
    size: 0.62,
    speed: 0.14,
    phase: 5.6,
    tilt: -0.04,
    surface: "gas",
    rings: true,
  },
  {
    id: "abyss",
    icon: FaWater,
    colors: ["#1ef0ff", "#042a6b", "#7dfff0"],
    glow: "#1ef0ff",
    underwater: true,
    climate: "ocean",
    orbitRadius: 15.0,
    size: 0.86,
    speed: 0.1,
    phase: 1.9,
    tilt: 0.12,
    surface: "ocean",
  },
];

const buildPlanets = (lang: Lang): Planet[] =>
  planetBase.map((base) => ({
    ...base,
    ...planetText[lang][base.id],
    ...(base.id === "projects" ? { projects: getProjects(lang) } : {}),
  }));

const planetsByLang: Record<Lang, Planet[]> = {
  sv: buildPlanets("sv"),
  en: buildPlanets("en"),
};

export const getPlanets = (lang: Lang): Planet[] => planetsByLang[lang];

/** Language-neutral use only (geometry, colours, ids) — e.g. inside the 3D scene. */
export const planets: Planet[] = planetsByLang.sv;

/** Planets listed in the main menu. */
export const MENU_PLANET_IDS = ["about", "projects", "cv"];
