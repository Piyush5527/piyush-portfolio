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
    skills: ['NoSQL databases', 'Git', 'Postman', 'Linux', 'Grafana', 'Docker'],
  },
  { name: 'Currently learning', level: 'learning', skills: ['Kubernetes', 'GCP', 'OCI'] },
] satisfies readonly SkillGroup[]
