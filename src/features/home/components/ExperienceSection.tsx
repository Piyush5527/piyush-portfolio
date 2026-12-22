import { experience } from '@/content/experience'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Link } from 'react-router-dom'
import { sectionPath } from '@/lib/routes'

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} className="section-spacing">
      <SectionHeading title="Experience" />
      <ol>
        <li className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-12">
          <div className="self-start border-l-2 border-primary pl-5">
            <p className="text-sm font-medium text-primary">{experience.period}</p>
            <h3 className="mt-3 text-2xl font-[630] tracking-tight">{experience.company}</h3>
            <p className="mt-2 max-w-[34ch] text-base leading-relaxed text-muted-foreground">
              {experience.progression}
            </p>
          </div>
          <div>
            <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-primary">
              {experience.bullets.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to={sectionPath('work')}
              className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              Explore the case studies
            </Link>
          </div>
        </li>
      </ol>
    </section>
  )
}
