import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { profile } from '@/content/profile'
import { ActionLink } from '@/components/shared/ActionLink'
import { Section } from '@/components/shared/Section'

export function ContactSection() {
  return (
    <Section id="contact" title="Contact">
      <p className="text-xl font-[640] leading-snug tracking-[-0.02em]">{profile.name}</p>
      <p className="mt-1 text-muted-foreground">
        {profile.role} · {profile.location}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {profile.email && (
          <ActionLink to={'mailto:' + profile.email}>
            <Mail aria-hidden="true" />
            Email me
          </ActionLink>
        )}
        {profile.resume && (
          <ActionLink to={profile.resume} download>
            <Download aria-hidden="true" />
            Download résumé
          </ActionLink>
        )}
        {profile.links.map((link) => (
          <ActionLink key={link.href} to={link.href} external variant="outline">
            {link.label}
            <ArrowUpRight aria-hidden="true" />
          </ActionLink>
        ))}
      </div>
    </Section>
  )
}
