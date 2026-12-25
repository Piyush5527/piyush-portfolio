import { Outlet } from 'react-router-dom'
import { useCalendarSeason } from '@/hooks/useCalendarSeason'
import { useParticlePreference } from '@/hooks/useParticlePreference'
import { RouteEffects } from './RouteEffects'
import { SeasonalParticles } from './SeasonalParticles'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function PageLayout() {
  const season = useCalendarSeason()
  const particles = useParticlePreference()

  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      {season && <SeasonalParticles key={season} paused={particles.paused} season={season} />}
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <SiteHeader
        particlesPaused={particles.paused}
        onToggleParticles={particles.toggle}
        showParticlesControl={season !== null}
      />
      <RouteEffects />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
