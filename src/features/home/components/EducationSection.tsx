import { education } from '@/content/education'
import { Section } from '@/components/shared/Section'

const details = [
  { label: 'CGPA', value: education.cgpa },
  { label: 'Achievement', value: education.rank },
  { label: 'Spoken languages', value: education.languages.join(', ') },
]

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-xl font-[640] leading-snug tracking-[-0.02em]">{education.degree}</h3>
        <p className="text-sm font-medium text-muted-foreground">{education.period}</p>
      </div>
      <p className="mt-1 text-muted-foreground">{education.institution}</p>
      <dl className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-x-8 gap-y-5">
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-semibold tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
