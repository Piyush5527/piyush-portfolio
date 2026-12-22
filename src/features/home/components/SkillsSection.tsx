import {
  Atom,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Database,
  Globe,
  Layers,
  Server,
  Terminal,
} from 'lucide-react'
import { skills } from '@/content/skills'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const coreIcons = [Coffee, Server, Atom, Code2, Globe, Database]
const additionalIcons = [Braces, Layers, Terminal]
const learningIcons = [Boxes, Cloud, Cloud]

export function SkillsSection() {
  const primary = skills.find((group) => group.level === 'primary')
  const additional = skills.filter((group) => group.level === 'additional')
  const learning = skills.find((group) => group.level === 'learning')

  return (
    <section id="skills" tabIndex={-1} className="section-spacing">
      <SectionHeading
        title="Technical skills"
        description="My core stack, broader toolkit and the technologies I am currently exploring."
      />
      {primary && (
        <Card className="gap-5 rounded-xl border-primary/20 bg-card py-6 shadow-none sm:py-8">
          <CardHeader className="px-5 sm:px-8">
            <CardTitle className="text-xl font-[630] tracking-tight">
              <h3>{primary.name}</h3>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-5 sm:px-8">
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,7.25rem),1fr))] gap-3">
              {primary.skills.map((skill, index) => {
                const Icon = coreIcons[index] ?? Code2
                return (
                  <li
                    key={skill}
                    className="flex min-w-0 flex-col items-start gap-3 rounded-lg border border-border bg-muted/50 p-4"
                  >
                    <Icon className="size-6 text-primary" aria-hidden="true" />
                    <span className="font-semibold tracking-tight">{skill}</span>
                  </li>
                )
              })}
            </ul>
          </CardContent>
        </Card>
      )}
      <h3 className="mt-8 mb-4 text-lg font-semibold tracking-tight">Additional technologies</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {additional.map((group, index) => {
          const Icon = additionalIcons[index] ?? Code2
          return (
            <Card
              key={group.name}
              className="gap-4 rounded-xl border-border bg-card py-5 shadow-none"
            >
              <CardHeader className="px-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-base font-semibold leading-tight">
                    <h4>{group.name}</h4>
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-5">
                <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm leading-relaxed text-muted-foreground">
                  {group.skills.map((skill) => (
                    <li key={skill} className="max-w-full">
                      <Badge
                        variant="secondary"
                        className="max-w-full whitespace-normal rounded-md px-2.5 py-1.5 text-sm font-normal"
                      >
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )
        })}
      </div>
      {learning && (
        <Card className="mt-6 gap-4 rounded-xl border-dashed border-primary/40 bg-muted/50 py-5 shadow-none">
          <CardContent className="flex flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{learning.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Cloud and container orchestration
              </p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {learning.skills.map((skill, index) => {
                const Icon = learningIcons[index] ?? Cloud
                return (
                  <li
                    key={skill}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold"
                  >
                    <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    {skill}
                  </li>
                )
              })}
            </ul>
          </CardContent>
        </Card>
      )}
    </section>
  )
}
