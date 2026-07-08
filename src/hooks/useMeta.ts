import { useEffect } from 'react'

/** Per-route <title> and meta description. */
export function useMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    if (description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', description)
    }
  }, [title, description])
}
