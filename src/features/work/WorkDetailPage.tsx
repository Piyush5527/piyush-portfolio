import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageContainer } from '@/components/layout/PageContainer'
import { Badge } from '@/components/ui/badge'
import { PageMetadata } from '@/components/shared/PageMetadata'
import { findProject, sectionPath, workPath } from '@/lib/routes'
import { publishedProjects } from '@/content/projects'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { CaseStudySection } from './components/CaseStudySection'

export function WorkDetailPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  if (!project) return <NotFoundPage />
  const related = publishedProjects
    .filter((item) => item.slug !== slug && item.featured)
    .slice(0, 2)
  return (
    <PageContainer className="py-10 sm:py-14">
      <PageMetadata path={workPath(project.slug)} project={project} />
      <Link
        to={sectionPath('work')}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All work
      </Link>
      <article className="mt-7 max-w-3xl">
        <header className="pb-8">
          <p className="font-medium text-primary">Professional case study</p>
          <h1 className="mt-3 text-[clamp(2.75rem,6vw,4.5rem)] font-semibold tracking-[-0.05em] leading-tight">
            {project.title}
          </h1>
          <p className="mt-3 text-xl text-muted-foreground">{project.summary}</p>
          <dl className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted-foreground">Contribution</dt>
              <dd className="mt-1 font-medium">{project.role}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Status</dt>
              <dd className="mt-1 font-medium capitalize">{project.status}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1.5">
                {skill}
              </Badge>
            ))}
          </div>
        </header>
        <div className="space-y-8">
          {project.sections.map((section) => (
            <CaseStudySection key={section.heading} section={section} />
          ))}
        </div>
        {project.links?.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex gap-2 text-primary"
          >
            {link.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        ))}
      </article>
      <section className="mt-14 border-t border-border pt-8">
        <h2 className="text-2xl font-semibold tracking-tight">Related work</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {related.map((item) => (
            <Link
              key={item.slug}
              to={workPath(item.slug)}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-5 hover:border-primary"
            >
              <span>
                <span className="block font-semibold">{item.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.summary}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5 text-primary" />
            </Link>
          ))}
        </div>
      </section>
    </PageContainer>
  )
}
