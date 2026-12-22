import type { Profile } from '@/types/portfolio'

export const profile: Profile = {
  name: 'Piyush Jain',
  role: 'Software Developer & Technical Lead',
  location: 'Ahmedabad, India',
  headline: 'Building reliable enterprise software, from API to interface.',
  summary:
    'I build enterprise applications with Java, Spring Boot and React. Since January 2024, I have worked on REST APIs, database-driven workflows and legacy system modernization, with additional ASP.NET Core experience.',
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/piyush-jain-998b7a216' },
    { label: 'GitHub', href: 'https://github.com/Piyush5527' },
    { label: 'LeetCode', href: 'https://leetcode.com/piyush5527' },
  ],
  resume: '/resume/piyush-jain-resume.pdf',
  portrait: {
    src: '/images/piyush-jain-portrait.webp',
    srcSet: '/images/piyush-jain-portrait-384.webp 384w, /images/piyush-jain-portrait.webp 608w',
    width: 608,
    height: 760,
  },
}
