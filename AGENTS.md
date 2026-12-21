# Piyush Jain — portfolio engineering instructions

You are the senior frontend engineer implementing a recruitment-focused portfolio. Build a production-quality, original, minimalist site, not an admin dashboard or a template clone.

## Confirmed launch decisions (21 Dec 2026)
- Production hosting: Cloudflare Pages Free, static assets only; no Workers, Pages Functions, paid services or billing activation. Docker is a locally tested portability artifact, not the production runtime.
- The owner will supply a real professional photograph and profile URLs (use verified résumé links if available). The site must render cleanly without them until supplied.
- Unreleased private personal projects must not appear in any public content, source repository, routes, sitemap or build artifact until deployed and explicitly approved. Do not add coming-soon cards.
- An affordable custom domain is optional; launch using a pages.dev URL and make canonical URL configurable. Do not purchase a domain.

## Read before coding
1. 01-PRODUCT.md — audience, pages, interactions and product scope.
2. 02-CONTENT.md — verified CV facts, project stories, publishing constraints.
3. 03-DESIGN.md — visual system, responsive layouts and shadcn component mapping.
4. 04-ARCHITECTURE.md — stack, boundaries, data model, rules.
5. 05-QUALITY.md — tests, SEO, accessibility, acceptance checks.
6. 06-DEPLOYMENT.md — Cloudflare Pages production deployment, Docker portability and fallback hosts.
7. 07-EXECUTION.md — staged implementation workflow and AI kickoff prompt.

## Non-negotiable engineering rules
- React + TypeScript strict + Vite + Tailwind CSS v4 + official shadcn/ui (Radix-based preset). Use supported stable compatible versions, record versions in package.json, commit lockfile.
- Add standard UI primitives with shadcn CLI. Do not hand-roll buttons, dialogs, menus, tooltips, tabs, sheets, accordions, inputs, cards, badges, separators, switches or command palettes. Domain wrappers may compose those primitives. Native semantic headings, anchors, sections and lists are fine.
- Single responsibility: one exported primary component per TSX file; named exports; small reusable components. No monolithic App.tsx, no duplication of variants, cards, nav items or theme handling. Do not split trivial markup into dozens of files.
- Tailwind utilities and semantic theme tokens. Avoid inline styles except genuinely dynamic CSS variables. No second UI kit.
- Light and dark modes with icon button, persisted preference, default system preference and no initial flash.
- Single source of truth for content; never fabricate project results, skills, public URLs, dates or certifications. Do not expose employer-private assets, contact phone, internal source code or secrets.
- No backend/database/auth needed for initial release. Do not shoehorn technologies into the runtime; prove backend/DevOps expertise through case studies, diagrams, tested Docker and CI. All optional live demos must genuinely work or be labeled concept/demo.
- Build accessible, mobile-first UI. No excessive motion. Honor reduced motion.
- Do not deploy to a paid service, buy a domain, enable billing or publish contact details without approval.
- Do not silently change architecture or broad scope. If an unresolvable decision affects cost, privacy or correctness, ask. Otherwise make a documented reasonable choice.
- Validate each phase using 05-QUALITY.md. Inspect actual desktop/mobile previews and run checks; do not simply assert they pass.

## Definition of done
Runnable locally, clean build, lint and typecheck, verified routes and keyboard controls, documented and tested production container, truthful public content, no placeholders visible in production, deployment instructions and actual test results. Never claim the site is deployed until a live URL is verified.
