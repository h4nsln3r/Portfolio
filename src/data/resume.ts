export type ResumeContact = {
  label: string;
  value: string;
  href?: string;
};

export type ResumeJob = {
  title: string;
  company: string;
  location?: string;
  period: string;
  description: string;
  highlights: string[];
  tech: string[];
};

export type ResumeEducation = {
  title: string;
  school?: string;
  period?: string;
  description: string;
};

export type ResumeProject = {
  title: string;
  description: string;
  tech: string[];
};

export const resume = {
  name: "Hannes Linnér",
  title: "Senior Frontend Developer",
  location: "Malmö",
  contacts: [
    { label: "E-post", value: "hannes.linner@gmail.com", href: "mailto:hannes.linner@gmail.com" },
    { label: "GitHub", value: "github.com/h4nsln3r", href: "https://github.com/h4nsln3r" },
    { label: "Ort", value: "Malmö, Sverige" },
  ] as ResumeContact[],

  profile: [
    "Senior Frontend Developer med nästan sex års erfarenhet från Biltema, där jag arbetat med storskalig e-handel, frontendarkitektur, analytics och kundnära system.",
    "Van vid moderna verktyg som React, TypeScript och Next.js, men också vid Optimizely (fd. Episerver) och .NET-baserade miljöer. Stark bakgrund inom betalningsintegrationer, GTM/GA4 och skalbara e-handelslösningar.",
    "Drivs av att skapa intuitiva användarupplevelser, lösa komplexa gränssnittsproblem och bygga frontend som kombinerar användbarhet, affärsvärde och teknisk kvalitet.",
  ],

  experience: [
    {
      title: "Senior Frontend Developer",
      company: "Biltema",
      period: "2020 – nu",
      description:
        "Avancerade från Junior till Senior Frontend Developer och bidrog till flera affärskritiska projekt inom e-handel och kundupplevelse, bland annat moderniseringen från traditionella .NET-lösningar till headless-applikationer.",
      highlights: [
        "Deltog i utvecklingen och lanseringen av Biltemas \"Pay & Collect\".",
        "Utvecklade och förvaltade kärndelar av e-handeln: produktsidor, varukorg, kassa och betalflöden.",
        "Arbetade i Optimizely (fd. Episerver) kopplat till Biltemas webbplattform.",
        "Integrerade betalleverantörer: Adyen, Klarna, Qliro och Resurs Bank.",
        "Byggde frontendapplikationer med React, TypeScript, Redux och Next.js.",
        "Arbetade parallellt i legacy .NET/CSHTML och nya headless-arkitekturer.",
        "Implementerade tracking med GTM och GA4, inklusive e-handelsspårning och consent via Cookiebot.",
        "Bidrog till SEO-förbättringar och frontendoptimeringar.",
        "Designade och utvecklade Biltemas kundterminaler i butik (EloView) med touchanpassade gränssnitt.",
        "Samarbetade tätt med designers, backendutvecklare, verksamhet och produktägare i agila team.",
      ],
      tech: [
        "React", "TypeScript", "Redux", "Next.js", "Optimizely", ".NET", "CSHTML", "SCSS",
        "GA4", "GTM", "Cookiebot", "Adyen", "Klarna", "Qliro", "Resurs Bank",
      ],
    },
  ] as ResumeJob[],

  education: [
    {
      title: "Informationsarkitektur",
      description:
        "Fokus på interaktionsdesign, UX, frontendutveckling, användbarhet och logisk gränssnittsdesign. Programmet innehöll även programmeringskurser i Python.",
    },
  ] as ResumeEducation[],

  skills: [
    { title: "Frontend", items: ["React", "TypeScript", "JavaScript", "Next.js", "Redux", "HTML5", "CSS3", "Sass/SCSS"] },
    { title: "CMS & plattformar", items: ["Optimizely/Episerver", ".NET", "CSHTML", "Headless"] },
    { title: "Analytics & tracking", items: ["GA4", "GTM", "Cookiebot", "Enhanced ecommerce", "SEO", "Consent management"] },
    { title: "Betallösningar", items: ["Adyen", "Klarna", "Qliro", "Resurs Bank"] },
    { title: "Övrigt", items: ["Supabase", "Python (grund)", "Responsiv design", "UX/interaktionsdesign", "Agilt arbete"] },
  ],

  projects: [
    {
      title: "Discgolfplattform",
      description:
        "Personlig plattform för discgolf med fokus på modern frontendarkitektur, användbarhet och skalbara utvecklingsflöden.",
      tech: ["Next.js", "TypeScript", "Supabase"],
    },
    {
      title: "Musik & kreativa projekt",
      description:
        "Aktiv musiker i två band i Malmö. Ansvarar för bandens webbplatser och digitala närvaro.",
      tech: ["React", "TypeScript"],
    },
  ] as ResumeProject[],

  strengths: [
    "Stark frontend- och UX-känsla",
    "Erfaren av storskaliga e-handelsplattformar",
    "God förståelse för analytics och tracking",
    "Problemlösande",
    "Självgående och ansvarstagande",
    "Van vid agil produktutveckling",
    "Bryggar mellan teknik och verksamhet",
  ],

  languages: [
    { name: "Svenska", level: "Modersmål" },
    { name: "Engelska", level: "Professionell nivå" },
  ],
};
