import { Outlet } from 'react-router-dom'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { RouteEffects } from './RouteEffects'
import { useState } from 'react'
import { SeasonalParticles } from './SeasonalParticles'
import { useSeasonPreference } from '@/hooks/useSeasonPreference'

export function PageLayout() {
  const { mode, season, selectMode } = useSeasonPreference()
  const [particlesPaused, setParticlesPaused] = useState(() => {
    try {
      return (
        typeof window !== 'undefined' &&
        window.localStorage.getItem('portfolio-particles-paused') === 'true'
      )
    } catch {
      return false
    }
  })

  function toggleParticles() {
    const next = !particlesPaused
    setParticlesPaused(next)
    try {
      window.localStorage.setItem('portfolio-particles-paused', String(next))
    } catch {
      /* Storage may be disabled. */
    }
  }

  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      <SeasonalParticles key={season} paused={particlesPaused} season={season} />
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <SiteHeader
        particlesPaused={particlesPaused}
        onToggleParticles={toggleParticles}
        seasonMode={mode}
        season={season}
        onChangeSeason={selectMode}
      />
      <RouteEffects />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
