import { ArrowDown, ArrowRight, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { profile } from '@/content/profile'
import { ActionLink } from '@/components/shared/ActionLink'
import { sectionPath } from '@/lib/routes'
import { skills } from '@/content/skills'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="py-14 sm:py-20 lg:py-[5.5rem]">
      <div
        className={
          profile.portrait ? 'grid items-center gap-10 md:grid-cols-[1fr_300px]' : 'max-w-[900px]'
        }
      >
        <div>
          <p className="mb-4 font-medium text-primary">
            {profile.name}{' '}
            <span className="mx-2 text-muted-foreground" aria-hidden="true">
              /
            </span>{' '}
            {profile.role}
          </p>
          <h1
            id="hero-heading"
            className="max-w-[13.5em] lg:text-balance text-[clamp(2.5rem,5.3vw,4.5rem)] leading-[1.08] font-semibold tracking-[-0.055em]"
          >
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.summary}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              {profile.location}
            </span>
            <span>{skills[0].skills.slice(0, 3).join(' · ')}</span>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ActionLink to={sectionPath('work')}>
              View my work <ArrowDown aria-hidden="true" />
            </ActionLink>
            {profile.resume && (
              <ActionLink to={profile.resume} download variant="outline">
                Download résumé <Download aria-hidden="true" />
              </ActionLink>
            )}
            <ActionLink to={sectionPath('contact')} variant="ghost">
              Contact <ArrowRight aria-hidden="true" />
            </ActionLink>
          </div>
          {profile.links.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.links.map((link) => (
                <ActionLink key={link.href} to={link.href} external variant="link">
                  {link.label} <ArrowUpRight aria-hidden="true" />
                </ActionLink>
              ))}
            </div>
          )}
        </div>
        {profile.portrait && (
          <img
            src={profile.portrait.src}
            width={profile.portrait.width}
            height={profile.portrait.height}
            alt={'Portrait of ' + profile.name}
            className="max-w-full w-64 rounded-xl border border-border object-cover aspect-[4/5] sm:w-full"
          />
        )}
      </div>
    </section>
  )
}
