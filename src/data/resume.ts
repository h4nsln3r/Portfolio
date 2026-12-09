import type { Lang } from "../i18n/language";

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

export type Resume = {
  name: string;
  title: string;
  location: string;
  contacts: ResumeContact[];
  profile: string[];
  experience: ResumeJob[];
  education: ResumeEducation[];
  skills: { title: string; items: string[] }[];
  projects: ResumeProject[];
  strengths: string[];
  languages: { name: string; level: string }[];
};

const biltemaTech = [
  "React", "TypeScript", "Redux", "Next.js", "Optimizely", ".NET", "CSHTML", "SCSS",
  "GA4", "GTM", "Adyen", "Klarna", "Qliro", "Resurs Bank",
];

const sv: Resume = {
  name: "Hannes Linnér",
  title: "Senior Frontend Developer",
  location: "Malmö",
  contacts: [
    { label: "E-post", value: "hannes.linner@gmail.com", href: "mailto:hannes.linner@gmail.com" },
    { label: "GitHub", value: "github.com/h4nsln3r", href: "https://github.com/h4nsln3r" },
    { label: "Ort", value: "Malmö, Sverige" },
  ],

  profile: [
    "Senior Frontend Developer med nästan sex års erfarenhet från Biltema, där jag arbetat med storskalig e-handel, frontendarkitektur, analytics och kundnära system.",
    "Van vid moderna verktyg som React, TypeScript och Next.js, men också vid Optimizely (fd. Episerver) och .NET-baserade miljöer. Stark bakgrund inom skalbara e-handelslösningar, betalningsintegrationer, tracking och analytics.",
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
        "Implementerade tracking med GTM och GA4, inklusive e-handelsspårning, och en egen consent-lösning för att följa lagkraven.",
        "Har på senare tid arbetat med tillgänglighetskraven.",
        "Bidrog till SEO-förbättringar och frontendoptimeringar.",
        "Designade och utvecklade HittaLätt (FindEasy), touchterminalerna i butik, och Biltemas mobilapp.",
        "Samarbetade tätt med designers, backendutvecklare, verksamhet och produktägare i agila team.",
      ],
      tech: biltemaTech,
    },
  ],

  education: [
    {
      title: "Informationsarkitektur",
      description:
        "Fokus på interaktionsdesign, UX, frontendutveckling, användbarhet och logisk gränssnittsdesign. Programmet innehöll även programmeringskurser i Python.",
    },
  ],

  skills: [
    { title: "Frontend", items: ["React", "TypeScript", "JavaScript", "Next.js", "Redux", "HTML5", "CSS3", "Sass/SCSS"] },
    { title: "CMS & plattformar", items: ["Optimizely/Episerver", ".NET", "CSHTML", "Headless"] },
    { title: "Analytics & tracking", items: ["GA4", "GTM", "Enhanced ecommerce", "SEO", "Consent"] },
    { title: "Betallösningar", items: ["Adyen", "Klarna", "Qliro", "Resurs Bank"] },
    { title: "Övrigt", items: ["Supabase", "Python (grund)", "Responsiv design", "UX/interaktionsdesign", "Tillgänglighet", "Agilt arbete"] },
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
  ],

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

const en: Resume = {
  name: "Hannes Linnér",
  title: "Senior Frontend Developer",
  location: "Malmö",
  contacts: [
    { label: "Email", value: "hannes.linner@gmail.com", href: "mailto:hannes.linner@gmail.com" },
    { label: "GitHub", value: "github.com/h4nsln3r", href: "https://github.com/h4nsln3r" },
    { label: "Location", value: "Malmö, Sweden" },
  ],

  profile: [
    "Senior Frontend Developer with almost six years of experience at Biltema, working with large-scale e-commerce, frontend architecture, analytics and customer-facing systems.",
    "Comfortable with modern tools like React, TypeScript and Next.js, as well as Optimizely (formerly Episerver) and .NET-based environments. Strong background in scalable e-commerce solutions, payment integrations, tracking and analytics.",
    "Driven by creating intuitive user experiences, solving complex interface problems and building frontends that combine usability, business value and technical quality.",
  ],

  experience: [
    {
      title: "Senior Frontend Developer",
      company: "Biltema",
      period: "2020 – present",
      description:
        "Advanced from Junior to Senior Frontend Developer and contributed to several business-critical projects in e-commerce and customer experience, including the modernisation from traditional .NET solutions to headless applications.",
      highlights: [
        "Took part in developing and launching Biltema's \"Pay & Collect\".",
        "Developed and maintained core parts of the web shop: product pages, cart, checkout and payment flows.",
        "Worked in Optimizely (formerly Episerver) connected to Biltema's web platform.",
        "Integrated payment providers: Adyen, Klarna, Qliro and Resurs Bank.",
        "Built frontend applications with React, TypeScript, Redux and Next.js.",
        "Worked in legacy .NET/CSHTML and new headless architectures in parallel.",
        "Implemented tracking with GTM and GA4, including e-commerce tracking, and a custom consent solution to meet legal requirements.",
        "Recently working with accessibility requirements.",
        "Contributed to SEO improvements and frontend optimisations.",
        "Designed and developed HittaLätt (FindEasy), the in-store touch terminals, and Biltema's mobile app.",
        "Worked closely with designers, backend developers, the business and product owners in agile teams.",
      ],
      tech: biltemaTech,
    },
  ],

  education: [
    {
      title: "Information Architecture",
      description:
        "Focused on interaction design, UX, frontend development, usability and logical interface design. The programme also included programming courses in Python.",
    },
  ],

  skills: [
    { title: "Frontend", items: ["React", "TypeScript", "JavaScript", "Next.js", "Redux", "HTML5", "CSS3", "Sass/SCSS"] },
    { title: "CMS & platforms", items: ["Optimizely/Episerver", ".NET", "CSHTML", "Headless"] },
    { title: "Analytics & tracking", items: ["GA4", "GTM", "Enhanced ecommerce", "SEO", "Consent"] },
    { title: "Payment solutions", items: ["Adyen", "Klarna", "Qliro", "Resurs Bank"] },
    { title: "Other", items: ["Supabase", "Python (basic)", "Responsive design", "UX/interaction design", "Accessibility", "Agile"] },
  ],

  projects: [
    {
      title: "Disc golf platform",
      description:
        "Personal disc golf platform focused on modern frontend architecture, usability and scalable development workflows.",
      tech: ["Next.js", "TypeScript", "Supabase"],
    },
    {
      title: "Music & creative projects",
      description:
        "Active musician in two bands in Malmö. Responsible for the bands' websites and digital presence.",
      tech: ["React", "TypeScript"],
    },
  ],

  strengths: [
    "Strong frontend and UX sense",
    "Experienced with large-scale e-commerce platforms",
    "Solid understanding of analytics and tracking",
    "Problem solver",
    "Self-driven and takes ownership",
    "Used to agile product development",
    "Bridges technology and business",
  ],

  languages: [
    { name: "Swedish", level: "Native" },
    { name: "English", level: "Professional proficiency" },
  ],
};

export const resumes: Record<Lang, Resume> = { sv, en };
