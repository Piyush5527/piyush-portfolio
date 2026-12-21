import type { SkillGroup } from '@/types/portfolio'

export const skills = [
  {
    name: 'Primary stack',
    level: 'primary',
    skills: ['Java', 'Spring Boot', 'React', 'TypeScript', 'REST APIs', 'SQL'],
  },
  {
    name: 'Additional technologies',
    level: 'additional',
    skills: [
      'C#',
      'ASP.NET Core',
      'JavaScript',
      'Laravel',
      'Angular',
      'Flutter',
      'Vue.js',
      'NoSQL databases',
      'JWT',
      'Git',
      'Postman',
      'Linux',
      'Grafana',
      'Docker',
    ],
  },
  { name: 'Currently learning', level: 'learning', skills: ['Kubernetes (fundamentals)'] },
] satisfies readonly SkillGroup[]
