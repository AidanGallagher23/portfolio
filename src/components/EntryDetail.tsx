import { Link } from 'react-router-dom'
import type { Entry, Section } from '../types'
import { StatusPill, Tag } from './Tag'
import { Reveal } from './Reveal'

/** The one detail-page layout every section shares. */
export function EntryDetail({
  entry,
  section,
}: {
  entry: Entry
  section: Section
}) {
  return (
    <Reveal>
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs">
          <Link
            to={section.path}
            className="text-ink-400 hover:text-accent-600 dark:hover:text-accent-400"
          >
            ← {section.title}
          </Link>
        </nav>

        <header>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-2xl font-bold sm:text-3xl">
              {entry.title}
            </h1>
            {entry.status && <StatusPill status={entry.status} />}
          </div>
          {entry.subtitle && (
            <p className="mt-2 text-lg text-ink-400">{entry.subtitle}</p>
          )}
          {entry.dates && (
            <p className="mt-1 font-mono text-sm text-ink-400">{entry.dates}</p>
          )}
        </header>

        {(entry.role || entry.meta) && (
          <dl className="mt-6 grid gap-x-8 gap-y-2 rounded-lg border border-ink-100 bg-white p-4 text-sm sm:grid-cols-[max-content_1fr] dark:border-ink-800 dark:bg-ink-900">
            {entry.role && (
              <>
                <dt className="font-mono text-xs text-ink-400 uppercase">Role</dt>
                <dd>{entry.role}</dd>
              </>
            )}
            {entry.meta &&
              Object.entries(entry.meta).map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="font-mono text-xs text-ink-400 uppercase">
                    {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        )}

        {entry.body?.map((paragraph, i) => (
          <p
            key={i}
            className="mt-4 leading-relaxed text-ink-700 dark:text-ink-300"
          >
            {paragraph}
          </p>
        ))}

        {entry.images?.map((img) => (
          <figure key={img.src} className="mt-8">
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full rounded-lg border border-ink-100 dark:border-ink-800"
            />
            {img.caption && (
              <figcaption className="mt-2 font-mono text-xs text-ink-400">
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}

        {entry.tags && entry.tags.length > 0 && (
          <section className="mt-8">
            <h2 className="font-mono text-xs text-ink-400 uppercase">
              Tools & methods
            </h2>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {entry.tags.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          </section>
        )}

        {entry.links && entry.links.length > 0 && (
          <section className="mt-8">
            <h2 className="font-mono text-xs text-ink-400 uppercase">Links</h2>
            <ul className="mt-2 space-y-1">
              {entry.links.map((l) => (
                <li key={l.url + l.label}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-accent-600 hover:underline dark:text-accent-400"
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </Reveal>
  )
}
