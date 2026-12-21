import { Link, useLocation } from 'react-router-dom'
import { profile } from '@/content/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { PageContainer } from './PageContainer'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'
import { ThemeToggle } from '@/components/shared/ThemeToggle'

export function SiteHeader() {
  const { pathname } = useLocation()
  const active = useActiveSection(pathname === '/')
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <PageContainer className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 font-semibold tracking-tight"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
          >
            PJ
          </span>
          {profile.name}
        </Link>
        <div className="flex items-center gap-1 md:gap-5">
          <DesktopNav active={active} />
          <ThemeToggle />
          <MobileNav />
        </div>
      </PageContainer>
    </header>
  )
}
