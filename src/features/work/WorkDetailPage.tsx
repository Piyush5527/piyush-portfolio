import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageMetadata } from '@/components/shared/PageMetadata'
import { ProjectRows } from '@/components/shared/ProjectRows'
import { findProject, sectionPath, workPath } from '@/lib/routes'
import { featuredProjects } from '@/content/projects'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { CaseStudySection } from './components/CaseStudySection'
import { ProjectFacts } from './components/ProjectFacts'

export function WorkDetailPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  if (!project) return <NotFoundPage />
  const related = featuredProjects.filter((item) => item.slug !== slug).slice(0, 2)
  return (
    <PageContainer className="pt-8 pb-14 sm:pt-10 sm:pb-20">
      <PageMetadata path={workPath(project.slug)} project={project} />
      <Link
        to={sectionPath('work')}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All work
      </Link>
      <article className="mt-6 sm:mt-8">
        <header className="border-b border-border pb-8 sm:pb-10">
          <p className="text-sm font-medium text-primary">Professional case study</p>
          <h1 className="mt-2 text-[clamp(2.4rem,5vw,3.75rem)] font-[640] leading-[1.05] tracking-[-0.035em]">
            {project.title}
          </h1>
          <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {project.summary}
          </p>
        </header>
        <div className="grid gap-10 pt-8 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)] lg:gap-16">
          <aside aria-label="Project summary" className="lg:order-last">
            <div className="lg:sticky lg:top-24">
              <ProjectFacts project={project} />
            </div>
          </aside>
          <div className="max-w-[70ch] space-y-8">
            {project.sections.map((section) => (
              <CaseStudySection key={section.heading} section={section} />
            ))}
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
              >
                {link.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </article>
      <section aria-labelledby="related-heading" className="mt-14 sm:mt-20">
        <h2 id="related-heading" className="mb-4 text-xl font-[640] tracking-[-0.02em]">
          Related work
        </h2>
        <ProjectRows projects={related} />
      </section>
    </PageContainer>
  )
}
