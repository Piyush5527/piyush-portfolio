import { Link, useLocation } from 'react-router-dom'
import { profile } from '@/content/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { PageContainer } from './PageContainer'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { ParticleToggle } from '@/components/shared/ParticleToggle'

export function SiteHeader({
  particlesPaused,
  onToggleParticles,
  showParticlesControl,
}: {
  particlesPaused: boolean
  onToggleParticles: () => void
  showParticlesControl: boolean
}) {
  const { pathname } = useLocation()
  const active = useActiveSection(pathname === '/')
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <PageContainer className="flex min-h-16 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1.5">
        <Link
          to="/"
          className="inline-flex min-h-[44px] min-w-0 flex-1 items-center text-base font-[680] tracking-[-0.02em]"
        >
          {profile.name}
        </Link>
        <div className="flex shrink-0 items-center gap-1 lg:gap-6">
          <DesktopNav active={active} />
          <div className="flex items-center lg:-mr-3 lg:border-l lg:border-border lg:pl-3">
            {showParticlesControl && (
              <ParticleToggle paused={particlesPaused} onToggle={onToggleParticles} />
            )}
            <ThemeToggle />
            <MobileNav />
          </div>
        </div>
      </PageContainer>
    </header>
  )
}
