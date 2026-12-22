import { useRef, type CSSProperties } from 'react'
import { seasonForMonth } from '@/lib/season'
import { useParticleInteraction } from '@/hooks/useParticleInteraction'

function seededFraction(seed: number) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return value - Math.floor(value)
}

export function SeasonalParticles({ paused }: { paused: boolean }) {
  const layer = useRef<HTMLDivElement>(null)
  const season = seasonForMonth(new Date().getMonth())
  useParticleInteraction(layer, paused, season)
  if (typeof window === 'undefined') return null
  const count = season === 'summer' || season === 'autumn' ? 18 : 28

  return (
    <div
      ref={layer}
      aria-hidden="true"
      className="seasonal-particles pointer-events-none fixed inset-0 z-0 overflow-hidden motion-reduce:hidden"
      data-season={season}
      data-paused={paused}
    >
      {Array.from({ length: count }, (_, index) => {
        const duration =
          (season === 'rainy' ? 2.8 : 12) + (index % 7) * (season === 'rainy' ? 0.3 : 1.5)
        const style = {
          '--particle-x': `${seededFraction(index * 17 + 1) * 100}%`,
          '--particle-size': `${season === 'autumn' ? 5 + (index % 4) : 2 + (index % 4)}px`,
          '--particle-duration': `${duration}s`,
          '--particle-delay': `${-duration * seededFraction(index * 23 + 91)}s`,
          '--particle-drift': `${(seededFraction(index * 31 + 47) - 0.5) * 96}px`,
          '--particle-opacity': 0.16 + (index % 4) * 0.035,
        } as CSSProperties
        return <span key={index} style={style} className="seasonal-particle" />
      })}
    </div>
  )
}
