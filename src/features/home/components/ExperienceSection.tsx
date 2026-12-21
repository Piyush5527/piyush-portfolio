import { experience } from '@/content/experience'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Separator } from '@/components/ui/separator'
import { Link } from 'react-router-dom'
import { sectionPath } from '@/lib/routes'

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} className="section-spacing border-t-0 pt-0">
      <Separator className="mb-10 sm:mb-14" />
      <SectionHeading title="Experience" />
      <ol>
        <li className="grid gap-5 md:grid-cols-[1fr_2fr] md:gap-12">
          <div className="border-l-2 border-primary pl-5">
            <p className="text-sm font-medium text-primary">{experience.period}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{experience.company}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {experience.progression}
            </p>
          </div>
          <div>
            <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-primary">
              {experience.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link
              to={sectionPath('work')}
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline"
            >
              Explore the case studies
            </Link>
          </div>
        </li>
      </ol>
    </section>
  )
}
