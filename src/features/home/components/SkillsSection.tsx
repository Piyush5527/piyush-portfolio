import { skills } from '@/content/skills'
import { SectionHeading } from '@/components/shared/SectionHeading'

export function SkillsSection() {
  const primary = skills.find((group) => group.level === 'primary')
  const additional = skills.filter((group) => group.level !== 'primary')
  return (
    <section id="skills" tabIndex={-1} className="section-spacing">
      <SectionHeading title="Technical skills" />
      {primary && (
        <div className="rounded-[3px] bg-muted px-5 py-6 sm:px-8 sm:py-8">
          <h3 className="mb-4 text-sm font-medium text-primary">{primary.name}</h3>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,7.5rem),1fr))] gap-x-4 gap-y-4">
            {primary.skills.map((skill) => (
              <li key={skill} className="text-lg font-[630] tracking-tight sm:text-xl">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-1 divide-y divide-border">
        {additional.map((group) => (
          <div
            key={group.level}
            className="grid gap-3 py-5 sm:grid-cols-[190px_1fr] sm:items-baseline"
          >
            <h3 className="font-semibold">{group.name}</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 leading-relaxed text-muted-foreground">
              {group.skills.map((skill) => (
                <li className="max-w-full" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
