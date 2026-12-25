import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { workPath } from '@/lib/routes'
import type { Project } from '@/types/portfolio'

export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      to={workPath(project.slug)}
      className="group grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 px-5 py-4 hover:bg-muted sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] sm:px-6"
    >
      <span className="font-semibold tracking-tight">{project.title}</span>
      <span className="col-start-1 text-sm leading-relaxed text-muted-foreground sm:col-start-auto">
        {project.summary} · {project.stack.slice(0, 2).join(', ')}
      </span>
      <span className="col-start-2 row-span-2 row-start-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary sm:col-start-auto sm:row-span-1 sm:row-start-auto">
        View project
        <ArrowRight
          className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  )
}
