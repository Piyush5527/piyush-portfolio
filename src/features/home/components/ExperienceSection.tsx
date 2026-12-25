import { ArrowRight, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { experience } from '@/content/experience'
import { profile } from '@/content/profile'
import { Section } from '@/components/shared/Section'
import { sectionPath } from '@/lib/routes'

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        <li>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-xl font-[640] tracking-[-0.02em]">{experience.company}</h3>
            <p className="text-sm font-medium text-muted-foreground">{experience.period}</p>
          </div>
          <p className="mt-1 font-medium text-primary">{profile.role}</p>
          <ol
            aria-label="Career progression"
            className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground"
          >
            {experience.progression.map((step, index) => (
              <li key={step} className="inline-flex items-center gap-2">
                {index > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                {step}
              </li>
            ))}
          </ol>
          <ul className="mt-5 max-w-[68ch] list-disc space-y-2.5 pl-5 leading-relaxed text-muted-foreground marker:text-primary/60">
            {experience.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link
            to={sectionPath('work')}
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Explore the case studies
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </li>
      </ol>
    </Section>
  )
}
