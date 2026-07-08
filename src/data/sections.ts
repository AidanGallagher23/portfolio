import type { Section } from '../types'
import { research } from './research'
import { ventures } from './ventures'
import { githubProjects } from './github'
import { websites } from './websites'

/**
 * SECTION REGISTRY — the single source of truth for the site's structure.
 *
 * Nav links, routes, section pages, and detail pages are all generated
 * from this array. To add a section (Publications, Talks, Awards, …):
 *
 *   1. Create src/data/<section>.ts exporting Entry[]
 *   2. Add one object here
 *
 * No layout or routing code needs to change.
 */
export const sections: Section[] = [
  {
    id: 'research',
    path: '/research',
    label: 'Research',
    title: 'Physics Research',
    description:
      'Undergraduate research in astronomical instrumentation, including ' +
      'SCALESim — a simulator for the SCALES exoplanet spectroscopy instrument.',
    intro:
      'REPLACE ME — one or two sentences framing your research interests ' +
      '(e.g. instrumentation, exoplanets, simulation).',
    entries: research,
  },
  {
    id: 'business',
    path: '/business',
    label: 'Business',
    title: 'Business & Ventures',
    description:
      'Torrey Studio and other ventures — what I build outside of coursework ' +
      'and research.',
    intro:
      'REPLACE ME — a sentence on why you build companies alongside research.',
    entries: ventures,
  },
  {
    id: 'github',
    path: '/projects',
    label: 'Projects',
    title: 'GitHub Projects',
    description:
      'Open-source and personal software projects, curated from my GitHub.',
    intro:
      'Selected repositories. Flip githubOverlay.enabled in ' +
      'src/data/sections.ts to pull live stars from the GitHub API.',
    entries: githubProjects,
    githubOverlay: { enabled: false },
  },
  {
    id: 'websites',
    path: '/websites',
    label: 'Websites',
    title: 'Websites',
    description: 'Sites and web apps I have designed, built, and shipped.',
    entries: websites,
  },
]

export function getSection(id: string): Section | undefined {
  return sections.find((s) => s.id === id)
}
