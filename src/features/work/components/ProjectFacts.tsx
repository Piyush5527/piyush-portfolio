import { SkillList } from '@/components/shared/SkillList'
import type { Project } from '@/types/portfolio'

export function ProjectFacts({ project }: { project: Project }) {
  return (
    <dl className="grid gap-5 rounded-lg border border-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-1">
      {project.role && (
        <div>
          <dt className="text-sm text-muted-foreground">Contribution</dt>
          <dd className="mt-1 font-semibold tracking-tight">{project.role}</dd>
        </div>
      )}
      <div>
        <dt className="text-sm text-muted-foreground">Status</dt>
        <dd className="mt-1 font-semibold tracking-tight capitalize">{project.status}</dd>
      </div>
      <div className="sm:col-span-2 lg:col-span-1">
        <dt className="mb-2 text-sm text-muted-foreground">Technology</dt>
        <dd>
          <SkillList skills={project.stack} />
        </dd>
      </div>
    </dl>
  )
}
