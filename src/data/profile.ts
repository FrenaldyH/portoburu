/**
 * Profile data
 *
 * Who you are. Shown in the left header (name, tagline, education, location, contact pills) and in
 * the About section (about paragraphs, skill tags).
 *
 * Fields
 *   tagline    one line under your name
 *   education  the date range is glued together: \u00a0 (non-breaking space) before the dash,
 *              then \u2060 (word joiner) and \u00a0 after it. Browsers may still break a line
 *              right after a dash, and the word joiner forbids that, so "2024 – Present"
 *              never splits across two lines.
 *   about      one string per paragraph; keep it short
 *   socials    contact links, in this order, after the CV and Email; most useful to a recruiter first
 *   cv         one PDF per language, in menu order; refresh the files with `pnpm cv`
 *   skills     plain list, no percentages or skill bars
 *
 * The field types are documented in src/types.ts (Profile).
 */
import type { Profile } from '../types'

export const profile: Profile = {
  name: 'Frenaldy Bestabba Hasugian',
  tagline: 'Informatics student at ITS building backend systems, grounded in competitive programming.',
  location: 'Surabaya, Indonesia',
  education: 'Informatics, Sepuluh Nopember Institute of Technology (2024\u00a0–\u2060\u00a0Present)',
  about: [
    "I'm an Informatics student at ITS focused on backend development with Go and PostgreSQL.",
    'Outside of coding, I spend my free time traveling and hiking.',
  ],
  email: 'frenaldyh@gmail.com',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/frenaldyh/' },
    { label: 'GitHub', url: 'https://github.com/FrenaldyH' },
    { label: 'Codeforces', url: 'https://codeforces.com/profile/FrenH' },
    { label: 'YouTube', url: 'https://www.youtube.com/@Frenaldyh' },
  ],
  cv: [
    { label: 'English', url: '/cv-en.pdf' },
    { label: 'Indonesia', url: '/cv-id.pdf' },
  ],
  skills: [
    'Go',
    'C/C++',
    'TypeScript',
    'JavaScript',
    'Python',
    'SQL',
    'React',
    'Gin',
    'GORM',
    'PostgreSQL',
    'Supabase',
    'Tailwind CSS',
    'Docker',
    'Git',
    'Linux',
  ],
}
