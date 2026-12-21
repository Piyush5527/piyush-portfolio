export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-7">
      <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.035em]">
        {title}
      </h2>
      {description && <p className="mt-2 max-w-[64ch] text-muted-foreground">{description}</p>}
    </div>
  )
}
