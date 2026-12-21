# Product specification — Piyush Jain

## Objective
A premium personal engineering portfolio for Java/full-stack and technical lead opportunities. A recruiter should identify the candidate, strongest technologies, real production experience and contact options within 10 seconds. A senior engineer should be able to drill down into credible implementation decisions and delivery trade-offs.

Audience: recruiters, engineering managers, technical interviewers and potential collaborators. Primary conversion: view resume and contact candidate. Secondary: inspect case studies and engineering work.

## Information architecture
- Home /: hero, selected work, career timeline, skills, engineering lab, education, contact.
- /work/:slug: reusable case-study template, only for published projects.
- /lab/:slug: engineering notes or small original demos; only create routes with actual content.
- /404 or not-found: friendly recovery with Home button.
- Use hash links for home sections, normal routes for detailed work. Header is sticky, compact and responsive; include desktop links, theme toggle, mobile navigation Sheet. Site footer repeats only essential links.

## Home sections (reading order)
1. Hero: Piyush Jain, Software Developer & Technical Lead; headline “Building reliable enterprise software, from API to interface.” Short summary with Java / Spring Boot / React, Ahmedabad, India. CTA: View my work and Download resume (only if approved PDF is bundled). Secondary link to contact. Use the owner-supplied professional photograph on the hero; omit it gracefully until provided. Use verified GitHub, LinkedIn and LeetCode links.
2. Featured work: three CV-backed professional case studies, cards with problem/contribution/stack and explicit detail link; no fake metrics or fake repo links.
3. Experience: Roima Intelligence India, Jan 2024–Present; internship-to-developer-to-lead progression without inventing promotion dates. Explain work through meaningful bullets and links to case studies.
4. Skills: curated groups with clear primary vs additional vs currently learning; no proficiency bars, percentage scores, decorative badge spam or fake years by technology. Show a small set of primary skills above fold; detailed stack lower.
5. Engineering lab: separate personal/learning work with explicit status. Show verified Kubernetes/GitOps learning and approved published projects only. Never show unreleased private personal projects or coming-soon placeholders. Add simple original architecture illustrations only when they clarify data flow. No fabricated screenshots.
6. Education: degree, institution, dates, verified CGPA and rank. Spoken languages.
7. Contact: clear action and verified links. Optional copy email button with accessible status. Do not invent message submission. A mailto link is enough at launch. No public phone by default.
8. Footer: name, copyright year, actual deployment label only if verified, links to approved profiles. “Built with React, TypeScript & shadcn/ui” is acceptable if accurate.

## Intuitive interaction design
- Scrollspy via IntersectionObserver, not noisy sticky bars. Anchors should account for sticky header, preserve browser history where appropriate.
- Each card navigates predictably; avoid nested interactive elements. Filters for work only if there are enough entries (All / Professional / Personal or meaningful categories); include reset/empty state and count.
- Case study: role, context, challenge, contribution, technical approach, testing/operational considerations, lessons, outcome (qualitative if no metrics), related projects, back navigation. Clearly distinguish proposed architecture from actual production implementation.
- Global command palette (optional P1): Ctrl/Cmd+K, navigate to sections and published work, no duplicate search feature, use shadcn Command + Dialog. Provide visible trigger and accessible alternative.
- Resume: regular file link, optional preview only if approved sanitized public PDF, keyboard/download behavior, file exists. Do not show disabled fake download in production.
- Theme toggles with one click between light/dark. First visit follows system; persist across navigation and reload. Icons and label describe action.
- Small original “How this site ships” section/route explaining source -> tests -> build -> hosting when truthful; optional local build metadata rather than live paid APIs.
- No user accounts, database, password flow, payments, live visitor counts, chatbots, analytics by default, or excessive animations.

## Priority
P0: responsive home + real content; work details; theme; resume/contact; SEO; accessibility; build/testing; Cloudflare Pages Free static deployment plus locally tested Docker recipe.
P1: case-study filters, command palette, original engineering pipeline visualization, blog/notes from actual material, selected demos, optional privacy-friendly analytics (opt-in).
P2: backend demo, Spring Boot API or public project integrations as standalone systems only if real requirements emerge. Never delay P0 for these.

## Product success checks
Recruiter can find experience/resume/contact using keyboard or mobile; engineer can distinguish shipped features vs exploration; new project can be added by editing typed content without changing layouts.
