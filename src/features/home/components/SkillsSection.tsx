import { skills } from '@/content/skills'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Badge } from '@/components/ui/badge'

export function SkillsSection() {
  return (
    <section id="skills" tabIndex={-1} className="section-spacing">
      <SectionHeading
        title="Technical skills"
        description="A curated view of my core stack, complementary tools and current learning."
      />
      <div className="divide-y divide-border border-y border-border">
        {skills.map((group) => (
          <div
            key={group.level}
            className="grid gap-3 py-5 sm:grid-cols-[190px_1fr] sm:items-baseline"
          >
            <h3 className="font-semibold">{group.name}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant={group.level === 'primary' ? 'default' : 'outline'}
                  className="px-3 py-1.5 text-sm font-medium"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
