import { site } from '@/content/site'
import type { Project } from '@/types/portfolio'

export function metadata(project?: Project) {
  return project
    ? {
        title: project.title + ' | Piyush Jain',
        description: project.summary + '. ' + project.contributions[0],
      }
    : { title: site.title, description: site.description }
}
export function canonical(path: string) {
  return site.url ? new URL(path, site.url).href : undefined
}
