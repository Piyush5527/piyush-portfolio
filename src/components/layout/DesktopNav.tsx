import { Link } from 'react-router-dom'
import { site } from '@/content/site'
import { sectionPath } from '@/lib/routes'
import { cn } from '@/lib/utils'

export function DesktopNav({ active }: { active: string }) {
  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
      {site.navigation.map(({ id, label }) => (
        <Link
          key={id}
          to={sectionPath(id)}
          aria-current={active === id ? 'location' : undefined}
          className={cn(
            'inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-muted-foreground decoration-primary decoration-2 underline-offset-8 hover:text-foreground',
            active === id && 'text-foreground underline',
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
