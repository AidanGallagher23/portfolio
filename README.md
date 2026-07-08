# Portfolio — Aidan Gallagher

Personal portfolio: CS & Physics @ University of San Diego, SCALESim research, Torrey Studio.

React + Vite + TypeScript + Tailwind v4, client-side routing via react-router. Dark mode is the primary theme with a light toggle.

## Commands

```sh
npm install
npm run dev       # local dev server
npm run build     # type-check + production build (dist/)
npm run preview   # serve the production build locally
```

## Editing content (no layout code required)

All content lives in `src/data/`:

| File | What it holds |
|---|---|
| `site.ts` | Name, bio, email, GitHub/LinkedIn URLs, resume path |
| `research.ts` | Physics research entries (SCALESim, …) |
| `ventures.ts` | Torrey Studio and other ventures |
| `github.ts` | Curated GitHub project cards |
| `websites.ts` | Other sites/apps built |
| `sections.ts` | **Section registry** — nav, routes, and pages are generated from this |

Every entry uses the shared `Entry` type (`src/types.ts`); every field is optional except `id`, `title`, `summary`. Entries with a `body` automatically get a detail page at `/<section>/<id>`.

### Adding a new section (Publications, Talks, Awards, …)

1. Create `src/data/publications.ts` exporting `Entry[]`.
2. Add one object to the array in `src/data/sections.ts`.

Nav link, routes, section page, and detail pages all appear automatically.

### Live GitHub stars (optional)

In `src/data/sections.ts`, set `githubOverlay: { enabled: true }` on the Projects section. Entries with a `repo: "owner/name"` field get live stars/descriptions; failures fall back to the curated data.

## Before publishing — REPLACE ME checklist

Search the repo for `REPLACE ME` / `REPLACE-ME`. In particular:

- [ ] `src/data/site.ts` — GitHub username, LinkedIn URL, bio sentence
- [ ] `src/data/*.ts` — real research/venture/project/website entries
- [ ] `public/resume.pdf` — currently a text stub, replace with your real PDF
- [ ] `public/images/` — replace placeholder SVGs; add `headshot.jpg` and swap the placeholder div in `src/pages/Home.tsx`
- [ ] `public/og.png` — 1200×630 social preview image (slot wired in `index.html`)
- [ ] `public/favicon.svg` — placeholder initials tile

## Deploying

Static output in `dist/` — works on Vercel, Netlify, or GitHub Pages. Because routing is client-side, configure SPA fallback (Vercel/Netlify: rewrite all routes to `/index.html`; a `vercel.json` is included).
