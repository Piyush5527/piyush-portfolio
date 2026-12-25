import { Atom, Code2, Coffee, Database, Globe, Server, type LucideIcon } from 'lucide-react'
import { primarySkills, supportingSkillGroups } from '@/content/skills'
import { Section } from '@/components/shared/Section'
import { SkillList } from '@/components/shared/SkillList'

const skillIcons: Record<string, LucideIcon> = {
  Java: Coffee,
  'Spring Boot': Server,
  React: Atom,
  TypeScript: Code2,
  'REST APIs': Globe,
  SQL: Database,
}

export function SkillsSection() {
  return (
    <Section
      id="skills"
      title="Technical skills"
      description="My core stack, broader toolkit and the technologies I am currently exploring."
    >
      <h3 className="mb-4 font-semibold tracking-tight">Primary stack</h3>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-3 sm:grid-cols-3">
        {primarySkills.map((skill) => {
          const Icon = skillIcons[skill] ?? Code2
          return (
            <li
              key={skill}
              className="flex min-w-0 items-center gap-3 rounded-lg border border-border bg-card px-4 py-3.5"
            >
              <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="min-w-0 font-semibold tracking-tight">{skill}</span>
            </li>
          )
        })}
      </ul>
      <div className="mt-8 divide-y divide-border border-y border-border">
        {supportingSkillGroups.map((group) => (
          <div
            key={group.name}
            className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-baseline sm:gap-6"
          >
            <h3 className="font-semibold tracking-tight">{group.name}</h3>
            <SkillList skills={group.skills} />
          </div>
        ))}
      </div>
    </Section>
  )
}
