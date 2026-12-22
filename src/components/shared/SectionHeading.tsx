export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-7 flex flex-col gap-2 sm:mb-9">
      <h2 className="text-[clamp(1.95rem,3.3vw,2.8rem)] font-[630] leading-[1.1] tracking-[-0.04em] text-balance">
        {title}
      </h2>
      {description && (
        <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}
