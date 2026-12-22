import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'

const roles = ['Developer', 'DevOps', 'Technical Lead', 'Learner'] as const

export function RoleLine() {
  const [text, setText] = useState<string>(roles[0])
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setTimeout>
    let role = 0
    let length = roles[0].length
    let deleting = true

    function tick() {
      length += deleting ? -1 : 1
      setText(roles[role].slice(0, length))
      if (deleting && length === 0) {
        role = (role + 1) % roles.length
        deleting = false
        timer = setTimeout(tick, 160)
      } else if (!deleting && length === roles[role].length) {
        deleting = true
        timer = setTimeout(tick, role === roles.length - 1 ? 2600 : 1700)
      } else {
        timer = setTimeout(tick, deleting ? 45 : 80)
      }
    }

    function reset() {
      clearTimeout(timer)
      role = 0
      length = roles[0].length
      deleting = true
      setText(roles[0])
      if (!motion.matches) timer = setTimeout(tick, 1800)
    }

    if (!motion.matches) timer = setTimeout(tick, 1800)
    motion.addEventListener('change', reset)
    return () => {
      clearTimeout(timer)
      motion.removeEventListener('change', reset)
    }
  }, [paused])

  return (
    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
      <span className="sr-only">
        I am a developer, technical lead, DevOps enthusiast and learner.
      </span>
      <span aria-hidden="true" className="inline-flex max-w-full flex-wrap items-baseline gap-x-2">
        I am a{' '}
        <span className="inline-grid text-primary">
          <span className="invisible col-start-1 row-start-1">Technical Lead</span>
          <span className="col-start-1 row-start-1">
            {text}
            <span className="ml-0.5 inline-block h-[0.9em] w-[2px] bg-primary align-baseline motion-reduce:hidden" />
          </span>
        </span>
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="size-11 text-muted-foreground motion-reduce:hidden"
        aria-label={paused ? 'Resume role animation' : 'Pause role animation'}
        onClick={() => {
          if (paused) setText(roles[0])
          setPaused(!paused)
        }}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </Button>
    </div>
  )
}
