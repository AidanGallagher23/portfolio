import { useCallback, useSyncExternalStore } from 'react'

/**
 * Dark is the primary theme (set on <html> in index.html before paint).
 * The toggle persists to localStorage; useSyncExternalStore keeps every
 * subscriber in sync with the actual class on <html>.
 */

let listeners: Array<() => void> = []

function subscribe(listener: () => void) {
  listeners.push(listener)
  return () => {
    listeners = listeners.filter((l) => l !== listener)
  }
}

function getSnapshot() {
  return document.documentElement.classList.contains('dark')
}

export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, () => true)

  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* private browsing */
    }
    listeners.forEach((l) => l())
  }, [])

  return { isDark, toggle }
}
