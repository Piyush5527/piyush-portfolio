import { useEffect, type RefObject } from 'react'
import type { Season } from '@/lib/season'

const radius = 150

export function useParticleInteraction(
  layer: RefObject<HTMLDivElement | null>,
  paused: boolean,
  season: Season,
) {
  useEffect(() => {
    if (paused || season === 'summer' || !layer.current) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const particles = Array.from(
      layer.current.querySelectorAll<HTMLElement>('.seasonal-particle'),
    ).map((element) => ({ element, x: 0, y: 0 }))
    let pointer: { x: number; y: number } | null = null
    let attracting = false
    let animationFrame: number | null = null
    let previousTime = 0

    function schedule() {
      if (animationFrame === null && !reducedMotion.matches && !document.hidden) {
        animationFrame = requestAnimationFrame(update)
      }
    }

    function update(time: number) {
      animationFrame = null
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 16.7
      previousTime = time
      const ease = 1 - Math.exp(-elapsed / 100)
      let displaced = false

      // Measure every particle before writing transforms to keep layout work batched.
      const positions = particles.map((particle) => particle.element.getBoundingClientRect())
      particles.forEach((particle, index) => {
        const position = positions[index]
        let targetX = 0
        let targetY = 0

        if (pointer && position.width > 0 && position.height > 0) {
          const deltaX = position.left + position.width / 2 - particle.x - pointer.x
          const deltaY = position.top + position.height / 2 - particle.y - pointer.y
          const distance = Math.hypot(deltaX, deltaY)
          if (distance < radius) {
            const proximity = 1 - distance / radius
            const strength = attracting ? -Math.min(distance, proximity * 50) : proximity * 76
            targetX = (distance > 0 ? deltaX / distance : 1) * strength
            targetY = (distance > 0 ? deltaY / distance : 0) * strength
          }
        }

        particle.x += (targetX - particle.x) * ease
        particle.y += (targetY - particle.y) * ease
        if (
          Math.abs(particle.x) < 0.1 &&
          Math.abs(particle.y) < 0.1 &&
          targetX === 0 &&
          targetY === 0
        ) {
          particle.x = 0
          particle.y = 0
          if (particle.element.style.translate) particle.element.style.removeProperty('translate')
        } else {
          particle.element.style.translate = `${particle.x}px ${particle.y}px`
          displaced = true
        }
      })

      if (pointer || displaced) schedule()
      else previousTime = 0
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'touch' || reducedMotion.matches) return
      pointer = { x: event.clientX, y: event.clientY }
      schedule()
    }

    function press(event: PointerEvent) {
      if (event.button !== 0 || event.pointerType === 'touch' || reducedMotion.matches) return
      attracting = true
      move(event)
    }

    function release() {
      attracting = false
      schedule()
    }

    function leave() {
      pointer = null
      attracting = false
      schedule()
    }

    function reset() {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame)
      animationFrame = null
      previousTime = 0
      pointer = null
      attracting = false
      for (const particle of particles) {
        particle.x = 0
        particle.y = 0
        particle.element.style.removeProperty('translate')
      }
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', press, { passive: true })
    window.addEventListener('pointerup', release, { passive: true })
    window.addEventListener('pointercancel', leave, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('blur', reset)
    document.addEventListener('visibilitychange', reset)
    reducedMotion.addEventListener('change', reset)

    return () => {
      reset()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', leave)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', reset)
      document.removeEventListener('visibilitychange', reset)
      reducedMotion.removeEventListener('change', reset)
    }
  }, [layer, paused, season])
}
