import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/content/profile'
import { deployment } from '@/content/site'
import { PageContainer } from './PageContainer'
import { sectionPath } from '@/lib/routes'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <PageContainer className="flex flex-col gap-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="mt-1">Built with React, TypeScript &amp; shadcn/ui.</p>
          {deployment.verified && deployment.provider && <p>Hosted on {deployment.provider}</p>}
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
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
              className="inline-flex items-center gap-1 py-3 hover:text-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </PageContainer>
    </footer>
  )
}
