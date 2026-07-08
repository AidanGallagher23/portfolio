import type { Entry } from '../types'

/** Other sites/apps built — client work, side projects, this site. */
export const websites: Entry[] = [
  {
    id: 'site-one',
    title: 'REPLACE ME — site name',
    summary: 'REPLACE ME — what the site does and who it is for.',
    tags: ['REPLACE ME — e.g. React', 'Tailwind', 'Vercel'],
    links: [{ label: 'Live site', url: 'https://REPLACE-ME.example.com' }],
    images: [
      {
        src: '/images/placeholder-screenshot.svg',
        alt: 'REPLACE ME — screenshot of the site',
      },
    ],
    featured: true,
  },
  {
    id: 'this-site',
    title: 'This portfolio',
    summary:
      'This site — React, Vite, TypeScript, and Tailwind, with a ' +
      'data-driven section registry so new sections are pure content.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    links: [
      { label: 'Source', url: 'https://github.com/REPLACE-ME/portfolio' },
    ],
  },
]
