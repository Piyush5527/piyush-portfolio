import type { CaseStudySection as Section } from '@/types/portfolio'

export function CaseStudySection({ section }: { section: Section }) {
  return (
    <section className="border-t border-border pt-7 first:border-t-0 first:pt-0">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mb-3 leading-relaxed text-muted-foreground">
          {paragraph}
        </p>
      ))}
      {section.bullets && (
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
          {section.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
