import { Boxes } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { skills } from '@/content/skills'

export function LabSection() {
  const learning = skills.find((group) => group.level === 'learning')
  return (
    <section id="lab" tabIndex={-1} className="section-spacing">
      <SectionHeading title="Engineering lab" />
      <article className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:items-center sm:gap-12">
        <div className="flex items-center gap-4">
          <div className="grid size-14 shrink-0 place-items-center rounded-[3px] bg-muted text-primary">
            <Boxes aria-hidden="true" className="size-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-primary">Currently learning</p>
            <h3 className="mt-1 text-xl font-[630] tracking-tight">
              {learning?.skills.join(' · ')}
            </h3>
          </div>
        </div>
        <p className="max-w-[64ch] leading-relaxed text-muted-foreground">
          Exploring container orchestration with Kubernetes, Google Cloud Platform (GCP), and Oracle
          Cloud Infrastructure (OCI) outside my production work.
        </p>
      </article>
    </section>
  )
}
