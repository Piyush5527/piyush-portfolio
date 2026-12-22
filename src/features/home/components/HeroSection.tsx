import { ArrowDown, Download, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '@/content/profile'
import { ActionLink } from '@/components/shared/ActionLink'
import { sectionPath } from '@/lib/routes'
import { RoleLine } from './RoleLine'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="py-8 sm:py-12 lg:py-14">
      <div
        className={
          profile.portrait
            ? 'grid items-center gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12'
            : 'max-w-4xl'
        }
      >
        <div className="min-w-0">
          <div className="mb-5 flex flex-col gap-1 sm:mb-7">
            <p className="text-xl font-semibold tracking-tight text-foreground">{profile.name}</p>
            <p className="text-sm font-medium text-primary sm:text-base">{profile.role}</p>
            <RoleLine />
          </div>
          <h1
            id="hero-heading"
            className="max-w-[15em] text-[clamp(2.08rem,6.5vw,4.15rem)] font-[630] leading-[1.08] tracking-[-0.04em] md:text-[clamp(2.45rem,4.2vw,4.15rem)] md:tracking-[-0.045em] md:text-balance"
          >
            {profile.headline}
          </h1>
          <p className="mt-5 max-w-[59ch] text-base leading-[1.7] text-muted-foreground sm:mt-6 sm:text-lg">
            {profile.summary}
          </p>
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {profile.location}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <ActionLink to={sectionPath('work')} className="px-5">
              View my work <ArrowDown aria-hidden="true" />
            </ActionLink>
            {profile.resume && (
              <ActionLink to={profile.resume} download variant="outline" className="px-5">
                <Download aria-hidden="true" />
                Download résumé
              </ActionLink>
            )}
          </div>
          <nav aria-label="Professional profiles" className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <Link
              to={sectionPath('contact')}
              className="inline-flex min-h-11 items-center text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Contact
            </Link>
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        {profile.portrait && (
          <figure className="relative mx-auto w-full max-w-[420px] self-center md:mx-0 md:justify-self-end">
            <div className="overflow-hidden rounded-[3px] bg-muted">
              <img
                src={profile.portrait.src}
                srcSet={profile.portrait.srcSet}
                sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, (min-width: 460px) 420px, calc(100vw - 40px)"
                width={profile.portrait.width}
                height={profile.portrait.height}
                alt={'Portrait of ' + profile.name}
                fetchPriority="high"
                className="block aspect-[4/5] w-full object-cover"
              />
            </div>
          </figure>
        )}
      </div>
    </section>
  )
}
