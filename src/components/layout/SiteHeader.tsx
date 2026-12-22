import { Link, useLocation } from 'react-router-dom'
import { profile } from '@/content/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { PageContainer } from './PageContainer'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { ParticleToggle } from '@/components/shared/ParticleToggle'
import { SeasonSelector } from '@/components/shared/SeasonSelector'
import type { Season, SeasonMode } from '@/lib/season'

export function SiteHeader({
  particlesPaused,
  onToggleParticles,
  seasonMode,
  season,
  onChangeSeason,
}: {
  particlesPaused: boolean
  onToggleParticles: () => void
  seasonMode: SeasonMode
  season: Season
  onChangeSeason: (mode: SeasonMode) => void
}) {
  const { pathname } = useLocation()
  const active = useActiveSection(pathname === '/')
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <PageContainer className="flex min-h-[68px] flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2">
        <Link
          to="/"
          className="inline-flex min-h-[44px] min-w-0 flex-1 items-center text-lg font-[680] tracking-[-0.035em]"
        >
          {profile.name}
        </Link>
        <div className="flex shrink-0 items-center gap-1 lg:gap-6">
          <DesktopNav active={active} />
          <div className="flex items-center gap-0.5 motion-reduce:hidden">
            <SeasonSelector mode={seasonMode} season={season} onChange={onChangeSeason} />
            <ParticleToggle paused={particlesPaused} onToggle={onToggleParticles} />
          </div>
          <ThemeToggle />
          <MobileNav />
        </div>
      </PageContainer>
    </header>
  )
}
