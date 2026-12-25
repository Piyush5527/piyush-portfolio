import type { CaseStudySection as Section } from '@/types/portfolio'

export function CaseStudySection({ section }: { section: Section }) {
  return (
    <section className="border-t border-border pt-8 first:border-t-0 first:pt-0">
      <h2 className="mb-3 text-xl font-[640] tracking-[-0.02em]">{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mb-3 leading-[1.75] text-muted-foreground last:mb-0">
          {paragraph}
        </p>
      ))}
      {section.bullets && (
        <ul className="list-disc space-y-2 pl-5 leading-[1.75] text-muted-foreground marker:text-primary/60">
          {section.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
