import type { Section } from '../types'
import { site } from '../data/site'
import { useMeta } from '../hooks/useMeta'
import { useGithubOverlay } from '../hooks/useGithubOverlay'
import { EntryCard } from '../components/EntryCard'
import { Reveal } from '../components/Reveal'

/**
 * Generic section page — renders any Section from the registry.
 * Featured entries sort first and span two columns.
 */
export function SectionPage({ section }: { section: Section }) {
  useMeta(`${section.title} — ${site.name}`, section.description)
  const entries = useGithubOverlay(section)

  const sorted = [...entries].sort(
    (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
  )

  return (
    <div>
      <Reveal>
        <header className="max-w-2xl">
          <h1 className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
            {section.title}
          </h1>
          <p className="mt-3 leading-relaxed text-ink-700 dark:text-ink-300">
            {section.intro ?? section.description}
          </p>
        </header>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {sorted.map((entry, i) => (
          <Reveal
            key={entry.id}
            delay={i * 60}
            className={entry.featured ? 'sm:col-span-2' : ''}
          >
            <EntryCard entry={entry} section={section} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}
