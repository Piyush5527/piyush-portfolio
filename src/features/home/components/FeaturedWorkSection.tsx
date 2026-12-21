import { publishedProjects } from '@/content/projects'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ProjectGrid } from '@/components/shared/ProjectGrid'
import { Link } from 'react-router-dom'
import { workPath } from '@/lib/routes'
import { ArrowUpRight } from 'lucide-react'

export function FeaturedWorkSection() {
  const featured = publishedProjects.filter((project) => project.featured)
  const other = publishedProjects.filter((project) => !project.featured)
  return (
    <section id="work" tabIndex={-1} className="section-spacing">
      <SectionHeading
        title="Selected work"
        description="Enterprise software delivery, application modernization and production workflows."
      />
      <ProjectGrid projects={featured} />
      {other.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">Additional projects</h3>
          <div className="grid gap-x-8 md:grid-cols-2">
            {other.map((project) => (
              <Link
                key={project.slug}
                to={workPath(project.slug)}
                className="flex items-center justify-between gap-4 border-b border-border py-4 hover:text-primary"
              >
                <div>
                  <p className="font-semibold">{project.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.summary} · {project.stack.slice(0, 2).join(', ')}
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
