import { Link } from 'react-router-dom'
import { sections } from '../data/sections'
import { site } from '../data/site'
import { useMeta } from '../hooks/useMeta'
import { Reveal } from '../components/Reveal'

export function Home() {
  useMeta(
    `${site.name} — CS & Physics`,
    `${site.name}: ${site.tagline}. Researcher on SCALESim, founder of Torrey Studio.`,
  )

  return (
    <div className="space-y-16">
      {/* Hero / bio */}
      <Reveal>
        <section className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-sm text-accent-600 dark:text-accent-400">
              // {site.tagline}
            </p>
            <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
              {site.name}
            </h1>
            <p className="mt-5 leading-relaxed text-ink-700 dark:text-ink-300">
              {site.bio}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.resumePath}
                download
                className="rounded bg-accent-500 px-4 py-2 font-mono text-sm font-medium text-ink-950 hover:bg-accent-400"
              >
                resume.pdf ↓
              </a>
              <Link
                to="/contact"
                className="rounded border border-ink-300 px-4 py-2 font-mono text-sm hover:border-accent-500/50 dark:border-ink-700"
              >
                contact →
              </Link>
            </div>
          </div>

          {/* Headshot placeholder — REPLACE ME: drop a photo at
              /public/images/headshot.jpg and swap this div for an <img> */}
          <div
            role="img"
            aria-label="Headshot placeholder"
            className="flex h-32 w-32 shrink-0 items-center justify-center rounded-lg border border-dashed border-ink-300 font-mono text-xs text-ink-400 sm:h-40 sm:w-40 dark:border-ink-700"
          >
            headshot
            <br />
            REPLACE ME
          </div>
        </section>
      </Reveal>

      {/* Section index — generated from the registry */}
      <section aria-labelledby="sections-heading">
        <h2
          id="sections-heading"
          className="font-mono text-xs text-ink-400 uppercase"
        >
          Index
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {sections.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <Link
                to={s.path}
                className="group block h-full rounded-lg border border-ink-100 bg-white p-5 transition-colors hover:border-accent-500/50 dark:border-ink-800 dark:bg-ink-900"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="font-mono font-semibold group-hover:text-accent-600 dark:group-hover:text-accent-400">
                    {s.title}
                  </h3>
                  <span className="font-mono text-xs text-ink-400">
                    {s.entries.length}{' '}
                    {s.entries.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-ink-300">
                  {s.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
