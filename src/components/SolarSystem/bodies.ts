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
  /** Short classification shown in the target readout, e.g. "Planet · Kontakt". */
  kind: string;
  tagline: string;
  icon: IconType;
  colors: [string, string, string];
  glow: string;
  description: string;
  /** What the visitor will find after landing, shown in the target readout. */
  scan: string[];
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

/** Decorative only — not clickable. */
export const sun = {
  id: "sun",
  colors: ["#ffb347", "#ff6a00", "#fff1c1"] as [string, string, string],
  glow: "#ffb347",
};

export const projects: Project[] = [
  {
    name: "discgoweb",
    description:
      "Discgolfplattform med banor, rundor och statistik. Byggd för att vara snabb att använda ute på banan.",
    tech: ["Next.js", "TypeScript", "Supabase"],
    repo: "https://github.com/h4nsln3r/discgoweb",
  },
  {
    name: "totes",
    description: "Webbplats för bandet totes — musik, spelningar och allt däremellan.",
    tech: ["TypeScript", "React", "SCSS"],
    repo: "https://github.com/h4nsln3r/totes",
    live: "https://h4nsln3r.github.io/totes/",
  },
  {
    name: "bojeng",
    description: "Bandsida för Bojeng med fokus på ljud, visuellt uttryck och bokningar.",
    tech: ["TypeScript", "React"],
    repo: "https://github.com/h4nsln3r/bojeng",
  },
  {
    name: "little-drive",
    description: "Litet JUCE-ljudplugin med pitch, formant och drive.",
    tech: ["C++", "JUCE"],
    repo: "https://github.com/h4nsln3r/little-drive",
  },
  {
    name: "hawaii",
    description: "E-handelskoncept med tydligt checkout-flöde och modern frontendstack.",
    tech: ["TypeScript", "React"],
    repo: "https://github.com/h4nsln3r/hawaii",
  },
];

export const planets: Planet[] = [
  {
    id: "about",
    name: "Om mig",
    kind: "Planet · Hembas",
    tagline: "Senior Frontend Developer · Malmö",
    icon: FaUserAstronaut,
    colors: ["#ff7ac6", "#7a1f5c", "#ffd1ec"],
    glow: "#ff7ac6",
    description:
      "Nästan sex år på Biltema där jag gått från junior till senior. Jag bygger e-handel, checkout-flöden och betalintegrationer, och bryr mig om att gränssnitt ska kännas självklara. På kvällarna spelar jag i två band.",
    scan: ["Vem jag är", "Mail, GitHub och LinkedIn"],
    facts: [
      { label: "Erfarenhet", value: "6 år" },
      { label: "Stack", value: "React · TS · Next.js" },
      { label: "Fokus", value: "UX & e-handel" },
    ],
    links: [contactLinks.mail, contactLinks.github, contactLinks.linkedin],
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
    name: "Projekt",
    kind: "Planet · Arkiv",
    tagline: "En blå fjällmålning av saker jag byggt",
    icon: FaRocket,
    colors: ["#3c8f4e", "#14321c", "#f4f7fb"],
    glow: "#d5efe0",
    description:
      "Sjö, skog och blå fjäll. Klicka på en topp för att zooma dit och läsa om projektet.",
    scan: [`${projects.length} berg / projekt`, "Zooma till en topp"],
    facts: [
      { label: "Repon", value: "12 publika" },
      { label: "Mest", value: "TypeScript" },
    ],
    links: [contactLinks.github],
    projects,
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
    name: "CV",
    kind: "Planet · Dokument",
    tagline: "Hela historien",
    icon: FaFileAlt,
    colors: ["#8af3ff", "#0b4a5a", "#ffe3a3"],
    glow: "#8af3ff",
    description:
      "Erfarenhet, tekniker och utbildning samlat på ett ställe, plus ett personligt brev.",
    scan: ["Mitt CV", "Personligt brev"],
    facts: [
      { label: "Frontend", value: "React · TS" },
      { label: "Betalning", value: "Adyen · Klarna" },
      { label: "Analys", value: "GA4 · GTM" },
    ],
    links: [
      { label: "Läs CV:t", href: "/cv", icon: FaFileAlt, internal: true },
      { label: "Personligt brev", href: "/brev", icon: FaEnvelope, internal: true },
    ],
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
    name: "Abyss",
    kind: "Planet · Okänd",
    tagline: "Signalen är förvrängd",
    icon: FaWater,
    colors: ["#1ef0ff", "#042a6b", "#7dfff0"],
    glow: "#1ef0ff",
    description:
      "En het blå värld där ytan inte är mark utan vatten. Dyk igenom spegeln och se vad som finns under.",
    scan: ["Vattenyta", "Något under spegeln"],
    facts: [
      { label: "Typ", value: "Oceanvärld" },
      { label: "Temperatur", value: "Het blå" },
      { label: "Status", value: "Okänd" },
    ],
    links: [],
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

export const allBodies: CelestialBody[] = planets;
