import { ArrowRight } from 'lucide-react'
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
import { SkillList } from './SkillList'

export function ProjectCard({ project, lead = false }: { project: Project; lead?: boolean }) {
  return (
    <Card
      className={cn(
        'group relative h-full gap-5 rounded-lg p-6 shadow-none transition-colors hover:border-primary/50 focus-within:border-primary/50 sm:p-7',
        lead &&
          'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:grid-rows-[1fr_auto] lg:gap-x-12 lg:p-9',
      )}
    >
      <CardHeader className={cn('gap-1.5 px-0', lead && 'lg:row-span-2 lg:content-start')}>
        <CardTitle
          className={cn(
            'text-xl font-[640] leading-tight tracking-[-0.02em]',
            lead && 'lg:text-[1.75rem]',
          )}
        >
          <h3>{project.title}</h3>
        </CardTitle>
        <CardDescription className="text-base leading-relaxed">{project.summary}</CardDescription>
        <SkillList skills={project.stack} className="mt-3" />
      </CardHeader>
      <CardContent className="flex-1 px-0">
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary/60">
          {project.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className={cn('-mb-2 px-0', lead && 'lg:col-start-2')}>
        <Link
          to={workPath(project.slug)}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary after:absolute after:inset-0 after:rounded-lg"
          aria-label={'Read ' + project.title + ' case study'}
        >
          Read case study
          <ArrowRight
            className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </CardFooter>
    </Card>
  )
}
