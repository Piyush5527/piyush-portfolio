import { ProjectRow } from './ProjectRow'
import type { Project } from '@/types/portfolio'

export function ProjectRows({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectRow project={project} />
        </li>
      ))}
    </ul>
  )
}
