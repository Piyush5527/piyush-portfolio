import { experience } from '@/content/experience'
import { profile } from '@/content/profile'
import { primarySkills } from '@/content/skills'

const facts = [
  { label: 'Company', value: experience.company },
  { label: 'Experience', value: experience.period },
  { label: 'Core stack', value: primarySkills.slice(0, 3).join(', ') },
  { label: 'Location', value: profile.location },
]

export function HeroFacts() {
  return (
    <dl className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-x-8 gap-y-5 border-t border-border pt-6 sm:mt-14 md:grid-cols-4">
      {facts.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="mt-1 font-semibold leading-snug tracking-tight">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
