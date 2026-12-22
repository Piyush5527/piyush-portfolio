import { useRef, type CSSProperties } from 'react'
import { Snowflake } from 'lucide-react'
import type { Season } from '@/lib/season'
import { useParticleInteraction } from '@/hooks/useParticleInteraction'

function seededFraction(seed: number) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return value - Math.floor(value)
}

export function SeasonalParticles({ paused, season }: { paused: boolean; season: Season }) {
  const layer = useRef<HTMLDivElement>(null)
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
        const frostCrystal = season === 'winter' && index % 3 !== 2
        const depth = seededFraction(index * 41 + 13)
        const duration = season === 'rainy' ? 1.7 + depth * 1.3 : 12 + (1 - depth) * 14
        const size =
          season === 'autumn'
            ? 10 + depth * 9
            : frostCrystal
              ? 7 + depth * 8
              : season === 'rainy'
                ? 14 + depth * 14
                : 3 + depth * 4
        const opacity = season === 'summer' ? 0.19 + depth * 0.13 : 0.3 + depth * 0.23
        const position = seededFraction(index * 17 + 1) * 100
        const style = {
          '--particle-x': `${season === 'rainy' ? position * 1.12 : position}%`,
          '--particle-size': `${size}px`,
          '--particle-duration': `${duration}s`,
          '--particle-delay': `${-duration * seededFraction(index * 23 + 91)}s`,
          '--particle-drift': `${(seededFraction(index * 31 + 47) - 0.5) * 116}px`,
          '--particle-opacity': opacity,
          '--particle-start-angle': `${seededFraction(index * 37 + 7) * 360}deg`,
        } as CSSProperties
        return (
          <span key={index} style={style} className="seasonal-particle" data-crystal={frostCrystal}>
            {frostCrystal && <Snowflake size="100%" strokeWidth={1.8} />}
          </span>
        )
      })}
    </div>
  )
}
