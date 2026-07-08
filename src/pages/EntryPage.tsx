import { useParams } from 'react-router-dom'
import type { Section } from '../types'
import { site } from '../data/site'
import { useMeta } from '../hooks/useMeta'
import { EntryDetail } from '../components/EntryDetail'
import { NotFound } from './NotFound'

/** Generic detail page: /<section>/<entryId>. */
export function EntryPage({ section }: { section: Section }) {
  const { entryId } = useParams()
  const entry = section.entries.find((e) => e.id === entryId)

  useMeta(
    entry ? `${entry.title} — ${site.name}` : `Not found — ${site.name}`,
    entry?.summary,
  )

  if (!entry) return <NotFound />
  return <EntryDetail entry={entry} section={section} />
}
