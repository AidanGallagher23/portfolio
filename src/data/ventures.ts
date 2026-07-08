import type { Entry } from '../types'

/** Business / startup entries. */
export const ventures: Entry[] = [
  {
    id: 'torrey-studio',
    title: 'Torrey Studio',
    subtitle: 'REPLACE ME — one-line description of what Torrey Studio does',
    summary:
      'REPLACE ME — e.g. "Software studio building web apps for small ' +
      'businesses in San Diego."',
    body: [
      'REPLACE ME — what Torrey Studio does, who its clients/users are, ' +
        'notable projects shipped, and anything quantifiable (revenue, ' +
        'users, launches).',
      'REPLACE ME — your role as founder: what you own (product, ' +
        'engineering, sales) and what you have learned.',
    ],
    role: 'Founder',
    status: 'active',
    dates: 'REPLACE ME — e.g. 2024 – present',
    tags: ['REPLACE ME — e.g. TypeScript', 'React', 'Consulting'],
    links: [
      { label: 'Website', url: 'https://REPLACE-ME.example.com' },
      { label: 'Press / deck', url: 'https://REPLACE-ME.example.com' },
    ],
    images: [
      {
        src: '/images/placeholder-logo.svg',
        alt: 'Torrey Studio logo — REPLACE ME',
      },
    ],
    featured: true,
  },
]
