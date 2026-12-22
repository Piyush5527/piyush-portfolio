import { publishedProjects } from '@/content/projects'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ProjectGrid } from '@/components/shared/ProjectGrid'
import { Link } from 'react-router-dom'
import { workPath } from '@/lib/routes'

export function FeaturedWorkSection() {
  const featured = publishedProjects.filter((project) => project.featured)
  const other = publishedProjects.filter((project) => !project.featured)
  return (
    <>
      <section id="work" tabIndex={-1} className="section-spacing">
        <SectionHeading
          title="Selected work"
          description="Enterprise software delivery, application modernization and production workflows."
        />
        <ProjectGrid projects={featured} />
      </section>
      {other.length > 0 && (
        <section id="additional-projects" className="pb-10 sm:pb-16">
          <h2 className="mb-4 text-2xl font-[630] tracking-tight">Additional projects</h2>
          <div className="divide-y divide-border border-y border-border">
            {other.map((project) => (
              <Link
                key={project.slug}
                to={workPath(project.slug)}
                className="grid min-h-16 gap-1 py-4 hover:text-primary sm:grid-cols-[1fr_2fr_auto] sm:items-center sm:gap-5"
              >
                <span className="text-lg font-semibold">{project.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {project.summary} · {project.stack.slice(0, 2).join(', ')}
                </span>
                <span className="text-sm font-medium text-primary underline underline-offset-4">
                  View project
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
