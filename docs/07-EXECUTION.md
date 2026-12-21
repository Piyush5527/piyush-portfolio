# AI development workflow

## Recommended model and tool
Use GPT-6.2 Sol with High reasoning in ChatGPT (if exposed in your model picker) for architectural decisions, detailed UI implementation, refactoring and test failures. Prefer the Codex coding workspace/agent when working with a Git repository: it can edit the project, execute tests, inspect the site and iterate. Select the strongest coding model available there; labels and availability vary. Use a faster/instant model only for small copy changes, basic questions or simple isolated fixes.
This is a workflow recommendation, not a benchmark or a claim about model availability in every account.

## Setup
Create a new repository (e.g. piyush-portfolio), place AGENTS.md at root and the seven numbered docs in docs/. Attach sanitized resume and verified public assets separately only if you intend them for public use. Keep unapproved materials outside repo. Initialize git before implementation. Start with P0; no deployment credentials or paid services until approval.
Use this as the first prompt in your coding agent:

> Implement my personal engineering portfolio using the root AGENTS.md and all docs/*.md as requirements. Read every document before coding. Treat 02-CONTENT.md as factual source of truth. Start by checking the repository, versions and missing publishing inputs. If a real decision blocks work, ask me; otherwise use the documented defaults. Propose a concise plan, then implement the P0 stages iteratively. Use official shadcn components, Tailwind v4, React strict TypeScript, reusable single-responsibility components and a data-driven layout. Keep the UI editorial and minimalist; both dark and light must be gorgeous and accessible. Build and test the website locally, inspect desktop/mobile in the browser, fix issues, and provide the commands/results. Prepare Cloudflare Pages Free static deployment and GitHub Actions checks; Docker support is local only. Do not deploy until I approve public content, or enable billing or buy domains. I will provide my professional headshot and exact profile links; omit unavailable assets/links gracefully. Exclude unreleased private projects entirely. Never invent resume facts, project links, metrics or hosting status. Omit unknown public fields rather than displaying placeholders. Finish with remaining launch checklist and actual test results.

## Milestones
1. **Bootstrap**: inspect repo; setup compatible Vite/Tailwind/shadcn; add strict TypeScript, aliases, lint/test scripts; confirm baseline starts. Commit.
2. **Foundation**: theme tokens/provider, route structure, layout, header/footer, typed content from CV, test theme and data integrity. Commit.
3. **Home**: implement hero, work cards, experience, skills, lab, education, contact. Verify layout at target widths and both themes. Commit.
4. **Case studies**: reusable details template and published project routes, meaningful navigation and real 404 fallback, metadata and actual links; implement approved resume/contact features. Commit.
5. **Quality**: test keyboard, screens, route refresh, reduced motion; prerender strategy, sitemap, responsive/performance checks; review all content and replace only verified items. Commit.
6. **Delivery**: multi-stage Docker + local smoke, CI, README, hosting-specific instructions; prepare Cloudflare Pages Free release; ask for approval before actual publication. Verify production after authorized deployment. Commit.
7. **P1 only after stable P0**: command palette, filters, authentic engineering lab visualizations/notes, optional analytics and standalone demos.
At each milestone run lint/typecheck/tests/build as applicable and record actual output. Do not implement everything in one giant component or skip browser review.

## Follow-up prompts
- “Review the rendered site in both themes at 390px and 1440px. Fix spacing, contrast, overflow, hierarchy and all accessibility issues you can verify; preserve my facts.”
- “Audit every component against AGENTS.md. Replace handmade primitives with official shadcn components and eliminate repeated layout/card code. Run tests afterward.”
- “Review public content against my approved CV; flag unverified links, claims or employer screenshots. Do not deploy.”
- “Prepare the verified Docker image and deployment plan for my chosen provider. Ask for anything involving billing, credentials or domain purchase.”
- “Add a new case study via typed project data without changing the shared template. Add a data test.”
