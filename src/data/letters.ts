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

export const generalLetter: LetterContent = {
  greeting: "Hej!",
  paragraphs: [
    "Jag heter Hannes Linnér och är frontendutvecklare med nästan sex års erfarenhet från Biltema, där jag har vuxit från junior till senior utvecklare. Där har jag arbetat med allt från produktsidor, varukorg och kassa till betalintegrationer, analytics och kundterminaler i butik.",
    "Det jag tycker är roligast är när teknik och användarupplevelse möts. Jag har en bakgrund inom informationsarkitektur och interaktionsdesign, och det märks i hur jag arbetar: jag vill förstå varför något byggs, vem det är till för och hur vi kan göra det enkelt att använda – inte bara att koden fungerar.",
    "Tekniskt trivs jag bäst i React, TypeScript och Next.js, men jag är också van vid att arbeta i äldre .NET-miljöer och Optimizely, och att modernisera dem steg för steg mot headless-lösningar. Jag har implementerat betalflöden med Adyen, Klarna, Qliro och Resurs Bank, och byggt upp spårning med GTM, GA4 och Cookiebot.",
    "Som kollega är jag självgående och tar ansvar, men jag mår som bäst i team där vi hjälps åt. Jag har arbetat tätt med designers, backendutvecklare, produktägare och verksamheten, och jag gillar att vara länken mellan teknik och affär.",
    "Utanför jobbet spelar jag i två band i Malmö och sköter deras webbplatser, och jag bygger gärna egna projekt – just nu en discgolfplattform i Next.js och Supabase.",
    "Jag skulle gärna berätta mer om hur jag kan bidra hos er. Tack för att du tog dig tid att läsa!",
  ],
  closing: "Med vänliga hälsningar",
};

/**
 * One entry per application. The key becomes the URL: /brev/<key>
 * Use lowercase letters, digits and dashes in keys.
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
