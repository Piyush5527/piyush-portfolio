import type { DeploymentInfo } from '@/types/portfolio'
import { profile } from './profile'

export const site = {
  title: 'Piyush Jain | Java & Full-Stack Software Engineer',
  description: profile.summary,
  url: import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') as string | undefined,
  navigation: [
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'lab', label: 'Lab' },
    { id: 'contact', label: 'Contact' },
  ],
}
export const deployment: DeploymentInfo = { verified: false }
