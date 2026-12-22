import { Link } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { workPath } from '@/lib/routes'
import type { Project } from '@/types/portfolio'

export function ProjectCard({ project, lead = false }: { project: Project; lead?: boolean }) {
  return (
    <Card
      className={cn(
        'relative h-full gap-5 rounded-none border-0 border-t border-border bg-transparent py-7 shadow-none transition-colors focus-within:border-primary',
        lead &&
          'rounded-[3px] border border-border bg-muted p-6 sm:p-8 lg:grid lg:grid-cols-[1fr_1.15fr] lg:gap-x-12 lg:p-10',
      )}
    >
      <CardHeader className={cn('gap-3 px-0', lead && 'lg:row-span-2')}>
        <CardTitle
          className={cn(
            'text-[1.85rem] font-[630] leading-[1.12] tracking-[-0.035em]',
            lead && 'text-[clamp(2.2rem,4vw,3.25rem)]',
          )}
        >
          <h3>{project.title}</h3>
        </CardTitle>
        <CardDescription
          className={cn('max-w-[35ch] text-base leading-relaxed', lead && 'text-lg')}
        >
          {project.summary}
        </CardDescription>
        <p className="mt-2 text-sm font-medium leading-relaxed text-primary">
          {project.stack.join(' · ')}
        </p>
      </CardHeader>
      <CardContent className="flex-1 px-0">
        <ul className="list-disc space-y-2.5 pl-5 text-[0.975rem] leading-relaxed text-muted-foreground marker:text-primary">
          {project.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className={cn('px-0 pt-0', lead && 'lg:col-start-2')}>
        <Link
          to={workPath(project.slug)}
          className="inline-flex min-h-11 items-center font-semibold text-primary underline decoration-primary/30 decoration-1 underline-offset-4 hover:decoration-primary after:absolute after:inset-0"
          aria-label={'Read ' + project.title + ' case study'}
        >
          Read case study
        </Link>
      </CardFooter>
    </Card>
  )
}
