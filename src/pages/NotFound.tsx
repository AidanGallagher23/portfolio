import { Link } from 'react-router-dom'
import { useMeta } from '../hooks/useMeta'
import { site } from '../data/site'

export function NotFound() {
  useMeta(`404 — ${site.name}`)
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="font-mono text-5xl font-bold text-accent-500">404</p>
      <p className="mt-4 text-ink-700 dark:text-ink-300">
        Nothing at this address.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block font-mono text-sm text-accent-600 hover:underline dark:text-accent-400"
      >
        ← back home
      </Link>
    </div>
  )
}
