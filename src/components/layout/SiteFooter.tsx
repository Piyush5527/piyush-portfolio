import { useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '@/content/profile'
import { deployment } from '@/content/site'
import { PageContainer } from './PageContainer'
import { sectionPath } from '@/lib/routes'

const subscribeNever = () => () => {}
const currentYear = () => new Date().getFullYear()
const prerenderedYear = () => null

export function SiteFooter() {
  // Omitted from prerendered HTML so an old build never shows or hydrates a stale year.
  const year = useSyncExternalStore(subscribeNever, currentYear, prerenderedYear)
  return (
    <footer className="relative z-10 border-t border-border">
      <PageContainer className="flex flex-col gap-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p>
            © {year} {profile.name}
          </p>
          <p className="mt-1">Built with React, TypeScript &amp; shadcn/ui.</p>
          {deployment.verified && deployment.provider && <p>Hosted on {deployment.provider}</p>}
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <Link to={sectionPath('work')} className="py-3 hover:text-primary">
            Work
          </Link>
          <Link to={sectionPath('contact')} className="py-3 hover:text-primary">
            Contact
          </Link>
          {profile.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center py-3 underline-offset-4 hover:text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </PageContainer>
    </footer>
  )
}
