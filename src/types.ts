/**
 * Shared content model. Every section's entries use this one shape,
 * so EntryCard and EntryDetail can render any section without
 * per-section layout code.
 */

export interface EntryLink {
  label: string
  url: string
}

export interface EntryImage {
  /** Path under /public, e.g. "/images/scalesim-psf.png" */
  src: string
  alt: string
  caption?: string
}

export interface Entry {
  /** URL slug for the detail page: /<section>/<id> */
  id: string
  title: string
  /** Short qualifier under the title, e.g. an org or advisor */
  subtitle?: string
  /** One-liner shown on the card */
  summary: string
  /** Paragraphs for the detail page (abstract, description, …) */
  body?: string[]
  /** Your role on this entry */
  role?: string
  /** e.g. "active" | "past" | "ongoing" — rendered as a status pill */
  status?: string
  dates?: string
  /** Tech stack / tools / methods, rendered as tags */
  tags?: string[]
  links?: EntryLink[]
  images?: EntryImage[]
  /** Arbitrary label→value rows for the detail page (e.g. PI, venue) */
  meta?: Record<string, string>
  /** GitHub "owner/repo" — enables live star/description overlay */
  repo?: string
  /** Cached/manual star count (overlaid by live data when enabled) */
  stars?: number
  /** Featured entries get a wider card at the top of the section */
  featured?: boolean
}

export interface Section {
  id: string
  /** Route path, e.g. "/research" */
  path: string
  /** Nav label */
  label: string
  /** Page <h1> */
  title: string
  /** Meta description + used for the section index card on Home */
  description: string
  /** Optional intro paragraph rendered above the entry grid */
  intro?: string
  entries: Entry[]
  /**
   * If set, the section overlays live data from the GitHub API onto
   * entries that declare a `repo`. Off by default (rate limits).
   */
  githubOverlay?: { enabled: boolean }
}
