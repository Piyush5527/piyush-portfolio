import { Boxes } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { skills } from '@/content/skills'

export function LabSection() {
  return (
    <section id="lab" tabIndex={-1} className="section-spacing">
      <SectionHeading
        title="Engineering lab"
        description="Ongoing technical learning outside my production work."
      />
      <article className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-muted text-primary">
          <Boxes aria-hidden="true" className="size-5" />
        </div>
        <div>
          <p className="text-sm font-medium text-primary">Currently learning</p>
          <h3 className="mt-1 text-lg font-semibold">{skills[2].skills[0]}</h3>
          <p className="mt-2 max-w-[64ch] text-muted-foreground">
            Exploring the foundations of container orchestration and Kubernetes.
          </p>
        </div>
      </article>
    </section>
  )
}
