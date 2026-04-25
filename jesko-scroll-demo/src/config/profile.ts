import portraitAsset from '../assets/1636395044223.jfif'

/** Portfolio — en källa för namn, kontakt och bild */
export const PROFILE = {
  name: 'Hannes Linnér',
  title: 'Frontend developer',
  tagline: 'TypeScript & React',
  email: 'hannes.linner@gmail.com',
  github: 'https://github.com/h4nsln3r',
  githubHandle: 'h4nsln3r',
  linkedInPhotoUrl:
    'https://media.licdn.com/dms/image/v2/C4E03AQG49mCkGyTH3Q/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1636395044223?e=1778112000&v=beta&t=i2wLXx4KrquSqK5DK5t4xlaqhbUbUCPvrA8dj7-yw_M',
  /** Bundlad porträttbild (Vite) — används i heron */
  portraitSrc: portraitAsset,
} as const
