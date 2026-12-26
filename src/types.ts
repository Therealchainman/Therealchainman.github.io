export interface Link {
  label: string
  href: string
}

export interface Profile {
  name: string
  initials: string
  headline: string
  bio: string
  /** Path under /public, e.g. /images/avatar.webp. If the file is missing, initials are shown. */
  photo: string
  /** Alt text for the photo. */
  photoAlt: string
  links: Link[]
}

export interface Stat {
  value: string
  label: string
}

export interface Role {
  company: string
  title: string
  period: string
  blurb: string
  bullets?: string[]
  stats?: Stat[]
  tags: string[]
}

export type ProjectKind = 'work' | 'personal' | 'learning' | 'school'

export interface Project {
  name: string
  kind: ProjectKind
  /** Company, for work projects. */
  org?: string
  /** Used to group and sort the /projects page (newest first). */
  year: number
  /** Shown next to the project, e.g. "2024 – now". */
  period: string
  /** Handpicked: shown on the home page. */
  featured?: boolean
  summary: string
  tags: string[]
  /** Repo or demo. Omit for private work. */
  href?: string
  /** Optional ASCII diagram; the first featured project with one gets the wide spotlight card. */
  diagram?: string
}

export interface Rating {
  platform: string
  rating: number
  contests: number
  href: string
}

export interface Book {
  title: string
  favorite?: boolean
  /** Spine colors for the bookshelf. */
  color: string
  ink: string
}
