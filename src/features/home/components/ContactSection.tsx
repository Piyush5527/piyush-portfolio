import { Download, Mail } from 'lucide-react'
import { profile } from '@/content/profile'
import { ActionLink } from '@/components/shared/ActionLink'

export function ContactSection() {
  return (
    <section id="contact" tabIndex={-1} className="my-9 sm:my-14">
      <div className="rounded-[3px] bg-primary p-6 text-primary-foreground sm:p-10 lg:p-12">
        <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
          <div>
            <h2 className="text-[clamp(2rem,3.5vw,3.1rem)] font-[630] leading-tight tracking-[-0.035em]">
              Contact
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              {profile.name} · {profile.location}
            </p>
            <p className="mt-1 text-sm leading-relaxed">{profile.role}</p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            {profile.email && (
              <ActionLink
                to={'mailto:' + profile.email}
                variant="outline"
                className="focus-visible:outline-primary-foreground border-primary-foreground/40 bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:text-primary"
              >
                <Mail aria-hidden="true" />
                Email me
              </ActionLink>
            )}
            {profile.links.map((link) => (
              <ActionLink
                key={link.href}
                to={link.href}
                external
                variant="outline"
                className="focus-visible:outline-primary-foreground border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary dark:bg-transparent dark:hover:bg-primary-foreground"
              >
                {link.label}
              </ActionLink>
            ))}
            {profile.resume && (
              <ActionLink
                to={profile.resume}
                download
                variant="outline"
                className="focus-visible:outline-primary-foreground border-primary-foreground/50 bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:text-primary dark:bg-primary-foreground dark:hover:bg-primary-foreground/90"
              >
                <Download aria-hidden="true" />
                Download résumé
              </ActionLink>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
