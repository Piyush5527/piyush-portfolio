import { ProjectCard } from './ProjectCard'
import type { Project } from '@/types/portfolio'

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  const [lead, ...remaining] = projects
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-x-12 md:gap-y-8">
      {lead && (
        <div className="md:col-span-2">
          <ProjectCard project={lead} lead />
        </div>
      )}
      {remaining.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}
