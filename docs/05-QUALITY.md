# Quality, testing and release criteria

## Accessibility
- WCAG 2.2 AA target (not a compliance certification). Landmark header/nav/main/footer; skip link; correct heading order; real links/buttons; keyboard navigation with focus visible and no trapped focus beyond managed dialogs.
- Verify 4.5:1 normal text contrast, 3:1 large text and relevant non-text boundaries in both themes.
- Icon buttons have accessible names; Sheet/Command/Dialog have titles and focus handling; copy feedback uses polite live region; meaningful images alt; decorative icons hidden.
- Responsive tests at 360, 390, 768, 1024 and 1440px; zoom 200%; no unintended horizontal overflow; long titles fit. Reduced motion and system theme honored.

## SEO and performance
- Descriptive title (“Piyush Jain | Java & Full-Stack Software Engineer”), unique per case study, truthful descriptions, canonical domain, Open Graph image only from approved assets, social preview metadata.
- Person JSON-LD with verified public URLs, role and location; no private phone. Sitemap with published routes, robots.txt, valid favicon and real 404 behavior when hosting permits.
- Prefer build-time prerender of homepage and public detail routes to generate usable HTML for crawlers and social previews (use compatible prerender option and test actual output). If not implementing prerender, document SPA SEO limitations and use static index metadata; don't claim full SSR SEO. Avoid indexing preview deployments where supported.
- Optimize images; explicit dimensions; no autoplay remote video; lazy-load below fold and routes if beneficial. Font subset + display swap. Track bundle size; target initial compressed JS under ~200KB, assess actual trade-offs.
- Aim for Lighthouse mobile performance ≥90, accessibility ≥95, SEO ≥95 on production-like build. Report actual measurements and conditions; not guaranteed. Core Web Vitals targets LCP ≤2.5s, CLS ≤0.1, INP ≤200ms (field data needed for actual INP).

## Automated checks
Scripts: dev, build (tsc + vite build), preview, typecheck, lint, format:check, test (nonwatch), test:e2e.
Unit: theme initialization and persistence; published data integrity (unique slugs, valid links, categories); route helpers and metadata; empty/missing optional fields.
Component: theme toggle keyboard/click, ProjectCard displays right title and link, mobile Sheet navigation, filter reset if added, conditional resume/contact link, invalid slug fallback.
E2E: home loads; open project then back; direct detail route reload; mobile nav closes; theme toggles/reloads; system preference and reduced motion; resume URL returns valid PDF if enabled; no console errors; verify not-found UI and public link targets. Run axe accessibility checks on representative routes. Use real local test fixtures, avoid network dependence.
CI: checkout, pinned Node/pnpm, frozen install, format/lint/typecheck/test/build, Playwright smoke (Chromium, additional browsers if resources), Docker build and smoke optional CI. Publish deploy only from successful main branch with explicit credentials setup and least privilege.
Use git commits per milestone, don't commit secrets, screenshots from private systems or full CV without approval.

## Manual acceptance
- Inspect actual desktop and mobile rendered pages in both themes, verify contrast/wrapping and loading.
- Main content is factual; private production details not leaked; no unverified profile URLs, false metrics, placeholder UI or fake hosting badges.
- No console errors, broken internal links, unavailable download or blank pages.
- Test Docker image locally, including port, deep links, assets, non-root process and cache behavior.
- Verify actual Cloudflare Pages URL and metadata only after deployment; direct route HTTP behavior and HTTPS; check static-only deployment, no Functions/Workers or billable add-ons. Confirm unreleased personal project data is absent from source, compiled assets, routes and sitemap. Test with and without the real portrait and profile URLs.
- Document limitations, commands run, test failures, screenshots/measurements, and remaining publishing inputs.

## Security/privacy
No backend/API keys or analytics by default. CSP and headers tailored to actual hosting; disallow framing as appropriate, MIME sniffing and overly permissive sources. If using prepaint inline script, use hash/nonce or compatible external script (test no flash). Configure referrer policy and safe external links. No private CV, client data or secrets in build. Use dependency audit, review findings rather than blindly force-upgrade. Avoid visitors' personal data collection.
