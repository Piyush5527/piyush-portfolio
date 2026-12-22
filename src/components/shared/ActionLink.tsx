import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ActionLink({
  to,
  children,
  variant = 'default',
  external = false,
  download = false,
  className,
}: {
  to: string
  children: ReactNode
  variant?: 'default' | 'outline' | 'ghost' | 'link'
  external?: boolean
  download?: boolean
  className?: string
}) {
  return (
    <Button
      asChild
      variant={variant}
      className={cn(
        'h-auto min-h-12 min-w-0 max-w-full whitespace-normal rounded-[4px] px-4 py-3 text-sm font-semibold',
        className,
      )}
    >
      {external || download || to.startsWith('mailto:') ? (
        <a
          href={to}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          download={download || undefined}
        >
          {children}
        </a>
      ) : (
        <Link to={to}>{children}</Link>
      )}
    </Button>
  )
}
