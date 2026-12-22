export type ProjectCategory = 'professional' | 'personal' | 'lab'
export type ProjectStatus = 'production' | 'prototype' | 'learning' | 'concept'
export interface ExternalLink {
  label: string
  href: string
}
export interface CaseStudySection {
  heading: string
  paragraphs?: readonly string[]
  bullets?: readonly string[]
}
export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  status: ProjectStatus
  summary: string
  role?: string
  stack: readonly string[]
  contributions: readonly string[]
  sections: readonly CaseStudySection[]
  links?: readonly ExternalLink[]
  featured?: boolean
  published: boolean
}
export interface SkillGroup {
  name: string
  level: 'primary' | 'additional' | 'learning'
  skills: readonly string[]
}
export interface Profile {
  name: string
  role: string
  location: string
  summary: string
  headline: string
  resume?: string
  email?: string
  portrait?: { src: string; srcSet?: string; width: number; height: number }
  links: readonly ExternalLink[]
}
export interface DeploymentInfo {
  provider?: string
  region?: string
  commit?: string
  deployedAt?: string
  verified: boolean
}
