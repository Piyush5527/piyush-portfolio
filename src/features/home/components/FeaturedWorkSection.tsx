import { additionalProjects, featuredProjects } from '@/content/projects'
import { ProjectGrid } from '@/components/shared/ProjectGrid'
import { ProjectRows } from '@/components/shared/ProjectRows'
import { Section } from '@/components/shared/Section'

export function FeaturedWorkSection() {
  return (
    <Section
      id="work"
      layout="stacked"
      title="Selected work"
      description="Enterprise software delivery, application modernization and production workflows."
    >
      <ProjectGrid projects={featuredProjects} />
      {additionalProjects.length > 0 && (
        <div id="additional-projects" className="mt-10">
          <h3 className="mb-4 text-lg font-semibold tracking-tight">Additional projects</h3>
          <ProjectRows projects={additionalProjects} />
        </div>
      )}
    </Section>
  )
}
