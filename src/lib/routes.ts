import { publishedProjects } from '@/content/projects'

export const workPath = (slug: string) => '/work/' + slug
export const findProject = (slug: string | undefined) =>
  publishedProjects.find((project) => project.slug === slug)
export const publicPaths = ['/', ...publishedProjects.map((project) => workPath(project.slug))]
export const sectionPath = (id: string) => '/#' + id
