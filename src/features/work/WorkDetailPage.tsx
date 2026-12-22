import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageContainer } from '@/components/layout/PageContainer'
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
    <PageContainer className="py-8 sm:py-12 lg:py-16">
      <PageMetadata path={workPath(project.slug)} project={project} />
      <Link
        to={sectionPath('work')}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All work
      </Link>
      <article className="mt-5 sm:mt-8">
        <header className="grid gap-7 border-b border-border pb-9 sm:pb-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-end lg:gap-16">
          <div>
            <p className="text-base font-medium text-primary">Professional case study</p>
            <h1 className="mt-4 text-[clamp(3.2rem,7vw,6.25rem)] font-[630] leading-[0.99] tracking-[-0.055em]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-[40ch] text-xl leading-relaxed text-muted-foreground sm:text-2xl">
              {project.summary}
            </p>
          </div>
          <div className="rounded-[3px] bg-muted p-5 sm:p-6">
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="text-sm text-muted-foreground">Contribution</dt>
                <dd className="mt-1 font-semibold">{project.role}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Status</dt>
                <dd className="mt-1 font-semibold capitalize">{project.status}</dd>
              </div>
              <div className="sm:col-span-2 lg:col-span-1">
                <dt className="text-sm text-muted-foreground">Technology</dt>
                <dd className="mt-1 leading-relaxed text-primary">{project.stack.join(' · ')}</dd>
              </div>
            </dl>
          </div>
        </header>
        <div className="max-w-3xl space-y-9 pt-10 sm:space-y-12 sm:pt-14">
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
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-primary underline underline-offset-4"
          >
            {link.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        ))}
      </article>
      <section className="mt-12 border-t border-border pt-8 sm:mt-16">
        <h2 className="text-[clamp(1.9rem,3.3vw,2.5rem)] font-[630] tracking-tight">
          Related work
        </h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {related.map((item) => (
            <Link
              key={item.slug}
              to={workPath(item.slug)}
              className="flex min-h-24 items-center justify-between gap-4 border-b border-border py-5 hover:text-primary"
            >
              <span>
                <span className="block text-xl font-semibold tracking-tight">{item.title}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{item.summary}</span>
              </span>
              <span className="text-sm font-medium text-primary underline underline-offset-4">
                View project
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageContainer>
  )
}
