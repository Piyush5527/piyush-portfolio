import { ArrowDown, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '@/content/profile'
import { ActionLink } from '@/components/shared/ActionLink'
import { cn } from '@/lib/utils'
import { sectionPath } from '@/lib/routes'
import { HeroFacts } from './HeroFacts'
import { RoleLine } from './RoleLine'

const profileLinkClass =
  'inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline'

export function HeroSection() {
  const { portrait } = profile
  return (
    <section aria-labelledby="hero-heading" className="pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20">
      <div
        className={cn(
          'grid gap-x-5 gap-y-6',
          portrait &&
            'grid-cols-[minmax(0,1fr)_96px] md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:grid-rows-[auto_1fr] md:gap-x-12 lg:gap-x-20',
        )}
      >
        <div className="min-w-0 self-center md:self-end">
          <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-0.5 text-sm font-medium text-primary sm:text-base">{profile.role}</p>
          <RoleLine />
        </div>
        {portrait && (
          <img
            src={portrait.src}
            srcSet={portrait.srcSet}
            sizes="(min-width: 768px) 320px, 96px"
            width={portrait.width}
            height={portrait.height}
            alt={'Portrait of ' + profile.name}
            fetchPriority="high"
            className="aspect-[4/5] w-full self-center rounded-lg border border-border bg-muted object-cover md:row-span-2"
          />
        )}
        <div className={cn('min-w-0', portrait && 'col-span-2 md:col-span-1')}>
          <h1
            id="hero-heading"
            className="max-w-[16em] text-[clamp(2.1rem,4.6vw,3.5rem)] font-[640] leading-[1.1] tracking-[-0.035em] text-balance"
          >
            {profile.headline}
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-muted-foreground sm:text-lg">
            {profile.summary}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ActionLink to={sectionPath('work')}>
              View my work <ArrowDown aria-hidden="true" />
            </ActionLink>
            {profile.resume && (
              <ActionLink to={profile.resume} download variant="outline">
                <Download aria-hidden="true" />
                Download résumé
              </ActionLink>
            )}
          </div>
          <nav aria-label="Professional profiles" className="mt-3 flex flex-wrap gap-x-6">
            <Link to={sectionPath('contact')} className={profileLinkClass}>
              Contact
            </Link>
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={profileLinkClass}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <HeroFacts />
    </section>
  )
}
