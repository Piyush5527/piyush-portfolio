import { education } from '@/content/education'
import { SectionHeading } from '@/components/shared/SectionHeading'

export function EducationSection() {
  return (
    <section id="education" tabIndex={-1} className="section-spacing">
      <SectionHeading title="Education" />
      <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] sm:gap-12">
        <div>
          <p className="text-sm font-medium text-primary">{education.period}</p>
          <h3 className="mt-2 text-2xl font-[630] leading-tight tracking-tight">
            {education.degree}
          </h3>
          <p className="mt-2 text-muted-foreground">{education.institution}</p>
        </div>
        <div className="flex flex-col gap-4 sm:border-l sm:border-border sm:pl-8">
          <div>
            <p className="text-sm font-medium text-muted-foreground">CGPA</p>
            <p className="mt-1 text-3xl font-[630] tracking-tight">{education.cgpa}</p>
            <p className="mt-1 text-sm text-muted-foreground">{education.rank}</p>
          </div>
          <div>
            <h3 className="font-semibold">Spoken languages</h3>
            <p className="mt-2 text-muted-foreground">{education.languages.join(' · ')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
