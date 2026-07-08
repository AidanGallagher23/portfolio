import { site } from '../data/site'
import { useMeta } from '../hooks/useMeta'
import { Reveal } from '../components/Reveal'

const rows = [
  { label: 'email', value: site.email, href: `mailto:${site.email}` },
  { label: 'github', value: site.githubUrl, href: site.githubUrl },
  { label: 'linkedin', value: site.linkedinUrl, href: site.linkedinUrl },
  { label: 'resume', value: 'resume.pdf', href: site.resumePath },
]

export function Contact() {
  useMeta(
    `Contact — ${site.name}`,
    `Get in touch with ${site.name} — email, GitHub, LinkedIn, resume.`,
  )

  return (
    <Reveal>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
          Contact
        </h1>
        <p className="mt-3 leading-relaxed text-ink-700 dark:text-ink-300">
          The fastest way to reach me is email. I'm open to research
          collaborations, software work, and conversations about
          instrumentation or startups.
        </p>

        <dl className="mt-8 divide-y divide-ink-100 rounded-lg border border-ink-100 bg-white dark:divide-ink-800 dark:border-ink-800 dark:bg-ink-900">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-8"
            >
              <dt className="w-24 shrink-0 font-mono text-xs text-ink-400 uppercase">
                {row.label}
              </dt>
              <dd className="min-w-0">
                <a
                  href={row.href}
                  {...(row.href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  {...(row.label === 'resume' ? { download: true } : {})}
                  className="break-all font-mono text-sm text-accent-600 hover:underline dark:text-accent-400"
                >
                  {row.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  )
}
