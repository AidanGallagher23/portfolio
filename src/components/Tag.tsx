export function Tag({ children }: { children: string }) {
  return (
    <span className="rounded border border-ink-300 px-1.5 py-0.5 font-mono text-xs text-ink-700 dark:border-ink-700 dark:text-ink-300">
      {children}
    </span>
  )
}

export function StatusPill({ status }: { status: string }) {
  const active = status.toLowerCase() === 'active'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-xs ${
        active
          ? 'bg-accent-500/10 text-accent-600 dark:text-accent-400'
          : 'bg-ink-100 text-ink-400 dark:bg-ink-800'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-accent-500' : 'bg-ink-400'}`}
        aria-hidden="true"
      />
      {status}
    </span>
  )
}
