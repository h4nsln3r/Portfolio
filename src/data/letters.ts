import type { Lang } from "../i18n/language";

export type LetterContent = {
  greeting: string;
  paragraphs: string[];
  closing: string;
};

export type CompanyLetter = {
  /** Displayed company name, e.g. "Boxt". */
  company: string;
  role?: string;
  /** Link to the job ad. */
  jobUrl?: string;
  greeting?: string;
  /** Company-specific paragraphs shown before the general letter body. */
  intro?: string[];
  /** Replaces the general body entirely when set. */
  paragraphs?: string[];
  /** Company-specific paragraphs shown after the general letter body. */
  outro?: string[];
  closing?: string;
};

const generalLetterSv: LetterContent = {
  greeting: "Hej!",
  paragraphs: [
    "Jag heter Hannes Linnér och är frontendutvecklare med nästan sex års erfarenhet från Biltema, där jag har vuxit från junior till senior utvecklare. Där har jag arbetat med allt från produktsidor, varukorg och kassa till betalintegrationer, analytics och kundterminaler i butik.",
    "Det jag tycker är roligast är när teknik och användarupplevelse möts. Jag har en bakgrund inom informationsarkitektur och interaktionsdesign, och det märks i hur jag arbetar: jag vill förstå varför något byggs, vem det är till för och hur vi kan göra det enkelt att använda – inte bara att koden fungerar.",
    "Tekniskt trivs jag bäst i React, TypeScript och Next.js, men jag är också van vid att arbeta i äldre .NET-miljöer och Optimizely, och att modernisera dem steg för steg mot headless-lösningar. Jag har implementerat betalflöden med Adyen, Klarna, Qliro och Resurs Bank, spårning med GTM och GA4, och en egen consent-lösning för att följa lagkraven. På senare tid har jag också arbetat med tillgänglighetskraven.",
    "Som kollega är jag självgående och tar ansvar, men jag mår som bäst i team där vi hjälps åt. Jag har arbetat tätt med designers, backendutvecklare, produktägare och verksamheten, och jag gillar att vara länken mellan teknik och affär.",
    "Utanför jobbet spelar jag i två band i Malmö och sköter deras webbplatser, och jag bygger gärna egna projekt – just nu en discgolfplattform i Next.js och Supabase.",
    "Jag skulle gärna berätta mer om hur jag kan bidra hos er. Tack för att du tog dig tid att läsa!",
  ],
  closing: "Med vänliga hälsningar",
};

const generalLetterEn: LetterContent = {
  greeting: "Hi!",
  paragraphs: [
    "My name is Hannes Linnér and I'm a frontend developer with almost six years of experience at Biltema, where I grew from junior to senior developer. There I've worked on everything from product pages, cart and checkout to payment integrations, analytics and in-store customer terminals.",
    "What I enjoy most is where technology and user experience meet. I have a background in information architecture and interaction design, and it shows in how I work: I want to understand why something is being built, who it's for and how we can make it easy to use – not just that the code works.",
    "Technically I'm most at home in React, TypeScript and Next.js, but I'm also used to working in older .NET environments and Optimizely, and to modernising them step by step towards headless solutions. I've implemented payment flows with Adyen, Klarna, Qliro and Resurs Bank, tracking with GTM and GA4, and a custom consent solution to meet legal requirements. Recently I've also been working with accessibility requirements.",
    "As a colleague I'm self-driven and take ownership, but I'm at my best in teams where we help each other. I've worked closely with designers, backend developers, product owners and the business, and I like being the link between technology and business.",
    "Outside work I play in two bands in Malmö and look after their websites, and I like building my own projects – right now a disc golf platform in Next.js and Supabase.",
    "I'd be happy to tell you more about how I can contribute to your team. Thank you for taking the time to read this!",
  ],
  closing: "Kind regards",
};

export const generalLetters: Record<Lang, LetterContent> = {
  sv: generalLetterSv,
  en: generalLetterEn,
};

/**
 * One entry per application. The key becomes the URL: /brev/<key>
 * Use lowercase letters, digits and dashes in keys.
 * Company letters are written in one language and are not affected by the language switch.
 */
export const companyLetters: Record<string, CompanyLetter> = {
  boxt: {
    company: "Boxt",
    role: "Frontendutvecklare",
    greeting: "Hej Boxt-teamet!",
    intro: [
      "Jag såg att ni söker en frontendutvecklare och blev direkt nyfiken. [Skriv här varför just Boxt lockar dig.]",
    ],
  },
};
