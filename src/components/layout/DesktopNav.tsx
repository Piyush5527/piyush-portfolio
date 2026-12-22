import { Link } from 'react-router-dom'
import { site } from '@/content/site'
import { sectionPath } from '@/lib/routes'
import { cn } from '@/lib/utils'

export function DesktopNav({ active }: { active: string }) {
  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
      {site.navigation.map(({ id, label }) => (
        <Link
          key={id}
          to={sectionPath(id)}
          aria-current={active === id ? 'location' : undefined}
          className={cn(
            'inline-flex min-h-11 items-center text-base font-medium text-muted-foreground decoration-primary underline-offset-8 hover:text-foreground',
            active === id && 'text-primary underline',
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
