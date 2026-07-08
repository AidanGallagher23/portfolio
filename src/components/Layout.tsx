import { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { sections } from '../data/sections'
import { site } from '../data/site'
import { useTheme } from '../hooks/useTheme'

function ThemeToggle() {
  const { isDark, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="rounded border border-ink-100 p-2 font-mono text-xs text-ink-400 hover:border-accent-500/50 hover:text-accent-600 dark:border-ink-800 dark:hover:text-accent-400"
    >
      {isDark ? 'light' : 'dark'}
    </button>
  )
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded px-2 py-1.5 font-mono text-sm transition-colors ${
    isActive
      ? 'text-accent-600 dark:text-accent-400'
      : 'text-ink-700 hover:text-accent-600 dark:text-ink-300 dark:hover:text-accent-400'
  }`

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Nav is generated from the section registry plus fixed Home/Contact.
  const navItems = (
    <>
      <NavLink to="/" end className={navLinkClass} onClick={() => setMenuOpen(false)}>
        ~/about
      </NavLink>
      {sections.map((s) => (
        <NavLink
          key={s.id}
          to={s.path}
          className={navLinkClass}
          onClick={() => setMenuOpen(false)}
        >
          ~/{s.label.toLowerCase()}
        </NavLink>
      ))}
      <NavLink to="/contact" className={navLinkClass} onClick={() => setMenuOpen(false)}>
        ~/contact
      </NavLink>
    </>
  )

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-accent-500 focus:px-3 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-ink-100 bg-ink-50/90 backdrop-blur dark:border-ink-800 dark:bg-ink-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="font-mono text-sm font-bold tracking-tight hover:text-accent-600 dark:hover:text-accent-400"
          >
            {site.name.toLowerCase().replace(' ', '.')}
            <span className="text-accent-500">_</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navItems}
            <span className="ml-2">
              <ThemeToggle />
            </span>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="rounded border border-ink-100 p-2 font-mono text-xs dark:border-ink-800"
            >
              {menuOpen ? '✕' : '≡'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Main"
            className="flex flex-col gap-1 border-t border-ink-100 px-4 py-3 md:hidden dark:border-ink-800"
          >
            {navItems}
          </nav>
        )}
      </header>

      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <Outlet />
      </main>

      <footer className="border-t border-ink-100 dark:border-ink-800">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-6 font-mono text-xs text-ink-400 sm:px-6">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="flex gap-4">
            <a href={`mailto:${site.email}`} className="hover:text-accent-600 dark:hover:text-accent-400">
              email
            </a>
            <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-600 dark:hover:text-accent-400">
              github
            </a>
            <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-600 dark:hover:text-accent-400">
              linkedin
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
