import { Cloud } from 'lucide-react'
import { Section } from '@/components/shared/Section'
import { learningSkills } from '@/content/skills'

export function LabSection() {
  return (
    <Section id="lab" title="Engineering lab">
      <article className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 sm:flex-row sm:gap-5 sm:p-7">
        <Cloud aria-hidden="true" className="size-6 shrink-0 text-primary" />
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-tight tracking-tight">
            {learningSkills.join(' · ')}
          </h3>
          <p className="mt-1 text-sm font-medium text-primary">Currently learning</p>
          <p className="mt-3 max-w-[64ch] leading-relaxed text-muted-foreground">
            Exploring Google Cloud Platform (GCP) and Oracle Cloud Infrastructure (OCI) outside my
            production work.
          </p>
        </div>
      </article>
    </Section>
  )
}
