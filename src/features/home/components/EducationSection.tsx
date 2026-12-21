import { education } from '@/content/education'
import { SectionHeading } from '@/components/shared/SectionHeading'

export function EducationSection() {
  return (
    <section id="education" tabIndex={-1} className="section-spacing">
      <SectionHeading title="Education" />
      <div className="grid gap-7 sm:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-sm font-medium text-primary">{education.period}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">{education.degree}</h3>
          <p className="mt-1 text-muted-foreground">{education.institution}</p>
          <p className="mt-3 font-medium">
            CGPA {education.cgpa} · {education.rank}
          </p>
        </div>
        <div className="sm:border-l sm:border-border sm:pl-8">
          <h3 className="font-semibold">Spoken languages</h3>
          <p className="mt-2 text-muted-foreground">{education.languages.join(' · ')}</p>
        </div>
      </div>
    </section>
  )
}
