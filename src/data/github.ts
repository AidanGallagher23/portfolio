import type { Entry } from '../types'

/**
 * Curated GitHub projects. Each entry's `repo` ("owner/name") lets the
 * optional live overlay (src/hooks/useGithubOverlay.ts) refresh stars
 * and descriptions from the GitHub API. Add repos by copying an object.
 */
export const githubProjects: Entry[] = [
  {
    id: 'project-one',
    title: 'REPLACE ME — repo name',
    summary: 'REPLACE ME — one-line description of the project.',
    tags: ['REPLACE ME — e.g. Python', 'CLI'],
    repo: 'REPLACE-ME-github-username/repo-one',
    stars: 0,
    links: [
      { label: 'Repository', url: 'https://github.com/REPLACE-ME/repo-one' },
      { label: 'Live demo', url: 'https://REPLACE-ME.example.com' },
    ],
    featured: true,
  },
  {
    id: 'project-two',
    title: 'REPLACE ME — repo name',
    summary: 'REPLACE ME — one-line description.',
    tags: ['REPLACE ME'],
    repo: 'REPLACE-ME-github-username/repo-two',
    stars: 0,
    links: [
      { label: 'Repository', url: 'https://github.com/REPLACE-ME/repo-two' },
    ],
  },
  {
    id: 'project-three',
    title: 'REPLACE ME — repo name',
    summary: 'REPLACE ME — one-line description.',
    tags: ['REPLACE ME'],
    repo: 'REPLACE-ME-github-username/repo-three',
    stars: 0,
    links: [
      { label: 'Repository', url: 'https://github.com/REPLACE-ME/repo-three' },
    ],
  },
]
