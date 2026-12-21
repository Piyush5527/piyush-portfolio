import { Link } from 'react-router-dom'
import { site } from '@/content/site'
import { sectionPath } from '@/lib/routes'
import { cn } from '@/lib/utils'

export function DesktopNav({ active }: { active: string }) {
  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
      {site.navigation.map(({ id, label }) => (
        <Link
          key={id}
          to={sectionPath(id)}
          aria-current={active === id ? 'location' : undefined}
          className={cn(
            'inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
            active === id && 'text-primary',
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
