import { useEffect, useState } from 'react'
import { site } from '@/content/site'

export function useActiveSection(onHome: boolean) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!onHome || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-20% 0px -55% 0px' },
    )
    for (const { id } of site.navigation) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [onHome])
  return onHome ? active : ''
}
