import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { profile } from '@/content/profile'
import { ActionLink } from '@/components/shared/ActionLink'

export function ContactSection() {
  return (
    <section id="contact" tabIndex={-1} className="my-14 sm:my-20">
      <div className="rounded-xl border border-border bg-card p-6 sm:p-10">
        <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-tight">Contact</h2>
        <p className="mt-3 text-lg font-medium">{profile.name}</p>
        <p className="mt-1 text-muted-foreground">{profile.role}</p>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4 text-primary" aria-hidden="true" />
          {profile.location}
        </p>
        {(profile.email || profile.links.length > 0) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {profile.email && (
              <ActionLink to={'mailto:' + profile.email}>
                <Mail aria-hidden="true" />
                Email me
              </ActionLink>
            )}
            {profile.links.map((link) => (
              <ActionLink key={link.href} to={link.href} external variant="outline">
                {link.label}
                <ArrowUpRight aria-hidden="true" />
              </ActionLink>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
