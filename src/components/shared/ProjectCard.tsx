import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { workPath } from '@/lib/routes'
import type { Project } from '@/types/portfolio'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="relative h-full gap-5 rounded-xl border-border pt-6 pb-3 shadow-none transition-colors hover:border-primary/60 focus-within:border-primary">
      <CardHeader className="gap-2 px-5 sm:px-6">
        <CardTitle className="text-[1.55rem] font-semibold tracking-tight">
          <h3>{project.title}</h3>
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed">{project.summary}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 px-5 sm:px-6">
        <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
          {project.contributions.map((item) => (
            <li className="flex gap-2" key={item}>
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((skill) => (
            <Badge key={skill} variant="secondary" className="font-normal">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="border-t border-border px-5 pt-2 sm:px-6">
        <Link
          to={workPath(project.slug)}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline after:absolute after:inset-0 after:rounded-xl"
          aria-label={'Read ' + project.title + ' case study'}
        >
          Read case study <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  )
}
