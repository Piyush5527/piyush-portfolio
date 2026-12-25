import type { SkillGroup } from '@/types/portfolio'

export const skills = [
  {
    name: 'Primary stack',
    level: 'primary',
    skills: ['Java', 'Spring Boot', 'React', 'TypeScript', 'REST APIs', 'SQL'],
  },
  { name: 'Backend & APIs', level: 'additional', skills: ['C#', 'ASP.NET Core', 'Laravel', 'JWT'] },
  {
    name: 'Frontend & mobile',
    level: 'additional',
    skills: ['JavaScript', 'Angular', 'Flutter', 'Vue.js'],
  },
  {
    name: 'Data & engineering tools',
    level: 'additional',
    skills: ['NoSQL databases', 'Git', 'Postman', 'Linux', 'Grafana', 'Docker', 'Kubernetes'],
  },
  { name: 'Currently learning', level: 'learning', skills: ['GCP', 'OCI'] },
] satisfies readonly SkillGroup[]

const skillsAt = (level: SkillGroup['level']) =>
  skills.filter((group) => group.level === level).flatMap((group) => group.skills)

export const primarySkills = skillsAt('primary')
export const learningSkills = skillsAt('learning')
export const supportingSkillGroups = skills.filter((group) => group.level !== 'primary')
