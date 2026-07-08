import { useEffect, useState } from 'react'
import type { Entry, Section } from '../types'

interface RepoInfo {
  stargazers_count: number
  description: string | null
  html_url: string
}

/**
 * Optionally overlays live GitHub data (stars, description) onto a
 * section's entries. Only runs when section.githubOverlay.enabled is
 * true and an entry declares `repo: "owner/name"`. Failures (offline,
 * rate limit) silently fall back to the curated data.
 */
export function useGithubOverlay(section: Section): Entry[] {
  const [entries, setEntries] = useState<Entry[]>(section.entries)

  useEffect(() => {
    setEntries(section.entries)
    if (!section.githubOverlay?.enabled) return

    const targets = section.entries.filter((e) => e.repo)
    if (targets.length === 0) return

    let cancelled = false
    Promise.all(
      targets.map((e) =>
        fetch(`https://api.github.com/repos/${e.repo}`)
          .then((r) => (r.ok ? (r.json() as Promise<RepoInfo>) : null))
          .catch(() => null),
      ),
    ).then((results) => {
      if (cancelled) return
      const byRepo = new Map<string, RepoInfo>()
      targets.forEach((e, i) => {
        const info = results[i]
        if (info && e.repo) byRepo.set(e.repo, info)
      })
      setEntries(
        section.entries.map((e) => {
          const info = e.repo ? byRepo.get(e.repo) : undefined
          if (!info) return e
          return {
            ...e,
            stars: info.stargazers_count,
            summary: info.description ?? e.summary,
          }
        }),
      )
    })
    return () => {
      cancelled = true
    }
  }, [section])

  return entries
}
