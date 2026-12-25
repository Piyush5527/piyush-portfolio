import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Home page section. `split` places the heading in a side rail on wide screens. */
export function Section({
  id,
  title,
  description,
  layout = 'split',
  children,
}: {
  id: string
  title: string
  description?: string
  layout?: 'split' | 'stacked'
  children: ReactNode
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      className={cn(
        'section-spacing',
        layout === 'split' && 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-x-12',
      )}
    >
      <div className="mb-7 sm:mb-9">
        <h2 className="text-[clamp(1.6rem,2.4vw,2rem)] font-[640] leading-tight tracking-[-0.025em] text-balance">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-[75ch] leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
