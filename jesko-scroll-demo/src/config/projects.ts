export type Project = {
  title: string
  url: string
  description: string
  tags: readonly string[]
}

export const PROJECTS: readonly Project[] = [
  {
    title: 'Discgo',
    url: 'https://discgoweb.vercel.app/',
    description:
      'Discgolf-app där du kan bli medlem och föra statistik över ditt discgolfande — rundor, kast och utveckling över tid.',
    tags: ['Supabase', 'React', 'TypeScript'],
  },
  {
    title: 'Totes',
    url: 'https://www.totes.band/',
    description: 'Bandsida för Totes — presentation, lyssning och känsla som matchar bandet.',
    tags: ['TypeScript', 'React'],
  },
  {
    title: 'Bojeng',
    url: 'https://www.bojeng.com/',
    description: 'Bandsida för Bojeng — samma typ av fokus på identitet och innehåll som live.',
    tags: ['TypeScript', 'React'],
  },
] as const
