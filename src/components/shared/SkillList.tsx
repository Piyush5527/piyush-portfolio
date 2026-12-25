import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function SkillList({
  skills,
  className,
}: {
  skills: readonly string[]
  className?: string
}) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {skills.map((skill) => (
        <li key={skill} className="max-w-full">
          <Badge
            variant="secondary"
            className="max-w-full whitespace-normal rounded-md border-border px-2.5 py-1 text-[0.8125rem] font-medium"
          >
            {skill}
          </Badge>
        </li>
      ))}
    </ul>
  )
}
