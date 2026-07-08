import { Link } from 'react-router-dom'
import type { Entry, Section } from '../types'
import { StatusPill, Tag } from './Tag'

/**
 * The one card component every section shares. Fields render only when
 * present, so research, ventures, repos, and websites all fit.
 */
export function EntryCard({
  entry,
  section,
}: {
  entry: Entry
  section: Section
}) {
  const detailHref = `${section.path}/${entry.id}`
  const hasDetail = Boolean(entry.body?.length)
  const screenshot = entry.images?.[0]

  return (
    <article
      className={`group relative flex flex-col rounded-lg border border-ink-100 bg-white p-5 transition-colors hover:border-accent-500/50 dark:border-ink-800 dark:bg-ink-900 ${
        entry.featured ? 'sm:col-span-2' : ''
      }`}
    >
      {screenshot && (
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          loading="lazy"
          className="mb-4 aspect-video w-full rounded border border-ink-100 object-cover dark:border-ink-800"
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <h3 className="font-mono text-base font-semibold">
          {hasDetail ? (
            // Stretched link: the whole card is clickable, but only one
            // tab stop for keyboard users.
            <Link
              to={detailHref}
              className="after:absolute after:inset-0 group-hover:text-accent-600 dark:group-hover:text-accent-400"
            >
              {entry.title}
            </Link>
          ) : (
            entry.title
          )}
        </h3>
        {typeof entry.stars === 'number' && entry.stars > 0 && (
          <span className="shrink-0 font-mono text-xs text-ink-400">
            ★ {entry.stars}
          </span>
        )}
        {entry.status && <StatusPill status={entry.status} />}
      </div>

      {entry.subtitle && (
        <p className="mt-0.5 text-sm text-ink-400">{entry.subtitle}</p>
      )}

      <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-ink-300">
        {entry.summary}
      </p>

      {entry.dates && (
        <p className="mt-2 font-mono text-xs text-ink-400">{entry.dates}</p>
      )}

      {entry.tags && entry.tags.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools and technologies">
          {entry.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
      )}

      {/* External links sit above the stretched link (relative + z) */}
      {(entry.links?.length || hasDetail) && (
        <div className="relative z-10 mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-ink-100 pt-3 text-sm dark:border-ink-800">
          {hasDetail && (
            <Link
              to={detailHref}
              className="font-mono text-xs text-accent-600 hover:underline dark:text-accent-400"
            >
              details →
            </Link>
          )}
          {entry.links?.map((l) => (
            <a
              key={l.url + l.label}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-ink-400 hover:text-accent-600 dark:hover:text-accent-400"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </article>
  )
}
