import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin, FaFileAlt, FaUserAstronaut } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export type SurfaceType = "rocky" | "gas";

export type BodyLink = {
  label: string;
  href: string;
  internal?: boolean;
};

export type CelestialBody = {
  id: string;
  name: string;
  tagline: string;
  icon: IconType;
  colors: [string, string, string];
  glow: string;
  description: string;
  facts: { label: string; value: string }[];
  link: BodyLink;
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

export const sun: CelestialBody = {
  id: "sun",
  name: "Hannes Linnér",
  tagline: "Senior Frontend Developer · Malmö",
  icon: FaUserAstronaut,
  colors: ["#ffb347", "#ff6a00", "#fff1c1"],
  glow: "#ffb347",
  description:
    "Nästan sex år på Biltema där jag gått från junior till senior. Jag bygger e-handel, checkout-flöden och betalintegrationer, och bryr mig om att gränssnitt ska kännas självklara. På kvällarna spelar jag i två band.",
  facts: [
    { label: "Erfarenhet", value: "6 år" },
    { label: "Stack", value: "React · TS · Next.js" },
    { label: "Fokus", value: "UX & e-handel" },
  ],
  link: { label: "Läs hela CV:t", href: "/cv", internal: true },
};

export const planets: Planet[] = [
  {
    id: "mail",
    name: "Mail",
    tagline: "Säg hej, jag svarar snabbt",
    icon: SiGmail,
    colors: ["#ff7ac6", "#7a1f5c", "#ffd1ec"],
    glow: "#ff7ac6",
    description:
      "Har du ett uppdrag, en idé eller vill bara snacka frontend? Skicka ett mail så hörs vi.",
    facts: [
      { label: "Svarstid", value: "Inom 24h" },
      { label: "Språk", value: "SV · EN" },
    ],
    link: { label: "hannes.linner@gmail.com", href: "mailto:hannes.linner@gmail.com" },
    orbitRadius: 3.6,
    size: 0.36,
    speed: 0.42,
    phase: 0.4,
    tilt: 0.06,
    surface: "rocky",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    tagline: "Karriär & nätverk",
    icon: FaLinkedin,
    colors: ["#2a8cff", "#0a2a66", "#8af3ff"],
    glow: "#4aa8ff",
    description:
      "Min resa från junior till senior frontendutvecklare på Biltema, med e-handel, Pay & Collect och kundterminaler i butik.",
    facts: [
      { label: "Roll", value: "Senior Frontend" },
      { label: "Bolag", value: "Biltema" },
      { label: "Sedan", value: "2020" },
    ],
    link: {
      label: "Öppna LinkedIn",
      href: "https://www.linkedin.com/in/hannes-linn%C3%A9r-6724a0151/",
    },
    orbitRadius: 5.4,
    size: 0.55,
    speed: 0.3,
    phase: 2.2,
    tilt: -0.08,
    surface: "rocky",
  },
  {
    id: "github",
    name: "GitHub",
    tagline: "Kod & sidoprojekt",
    icon: FaGithub,
    colors: ["#b28bff", "#2b1659", "#e8dcff"],
    glow: "#b28bff",
    description:
      "Här bor mina sidoprojekt, bland annat en discgolfplattform i Next.js och Supabase, och den här portfolion.",
    facts: [
      { label: "Senast", value: "Discgolf-app" },
      { label: "Stack", value: "Next · Supabase" },
    ],
    link: { label: "Öppna GitHub", href: "https://github.com/h4nsln3r" },
    orbitRadius: 7.6,
    size: 0.85,
    speed: 0.2,
    phase: 4.1,
    tilt: 0.05,
    surface: "gas",
    moon: true,
  },
  {
    id: "cv",
    name: "CV",
    tagline: "Hela historien",
    icon: FaFileAlt,
    colors: ["#8af3ff", "#0b4a5a", "#ffe3a3"],
    glow: "#8af3ff",
    description:
      "Erfarenhet, tekniker, betallösningar och utbildning samlat på ett ställe.",
    facts: [
      { label: "Frontend", value: "React · TS" },
      { label: "Betalning", value: "Adyen · Klarna" },
      { label: "Analys", value: "GA4 · GTM" },
    ],
    link: { label: "Läs CV:t", href: "/cv", internal: true },
    orbitRadius: 10.2,
    size: 0.68,
    speed: 0.14,
    phase: 5.6,
    tilt: -0.04,
    surface: "gas",
    rings: true,
  },
];

export const allBodies: CelestialBody[] = [sun, ...planets];
