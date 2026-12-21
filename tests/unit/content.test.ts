import { expect, test } from 'vitest'
import { publishedProjects } from '@/content/projects'
import { findProject, publicPaths, workPath } from '@/lib/routes'
import { profile } from '@/content/profile'
import { metadata } from '@/lib/metadata'

test('public project data is unique, complete and routable', () => {
  expect(new Set(publishedProjects.map((p) => p.slug)).size).toBe(publishedProjects.length)
  expect(publishedProjects.filter((p) => p.featured)).toHaveLength(3)
  for (const project of publishedProjects) {
    expect(project.slug).toMatch(/^[a-z0-9-]+$/)
    expect(project.published).toBe(true)
    expect(project.sections.length).toBeGreaterThan(2)
    expect(findProject(project.slug)).toBe(project)
    expect(publicPaths).toContain(workPath(project.slug))
    expect(metadata(project).title).toContain(project.title)
    for (const link of project.links ?? []) expect(link.href).toMatch(/^https:\/\//)
  }
  expect(findProject('missing')).toBeUndefined()
})
test('public profile links use HTTPS and optional resume is a local PDF', () => {
  for (const link of profile.links) expect(link.href).toMatch(/^https:\/\//)
  if (profile.resume) expect(profile.resume).toMatch(/^\/resume\/[^/]+\.pdf$/)
})
