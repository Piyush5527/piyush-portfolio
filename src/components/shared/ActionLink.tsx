import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function ActionLink({
  to,
  children,
  variant = 'default',
  external = false,
  download = false,
}: {
  to: string
  children: ReactNode
  variant?: 'default' | 'outline' | 'ghost' | 'link'
  external?: boolean
  download?: boolean
}) {
  return (
    <Button asChild variant={variant} className="min-h-11 whitespace-normal">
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
