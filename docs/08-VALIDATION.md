# Local implementation and validation — 21 Dec 2026

Status: P0 portfolio implementation available for owner review on the local Docker preview at http://127.0.0.1:18080/. Publication remains pending explicit owner approval.

## Milestone record

| Stage | Implementation and validation |
| --- | --- |
| Bootstrap | Initialized local Git, used the Vite React TypeScript scaffold, pinned Node/pnpm and stable dependencies, generated the official Radix New York shadcn configuration and six used components. Installed the frozen lockfile in Docker. Vite dev server started and returned HTTP 200. |
| Foundation | Implemented semantic light/dark tokens, persisted and system preference with a pre-paint script, typed content, shared layout, mobile Sheet, routes and metadata. Unit and browser checks passed. |
| Home | Implemented all seven sections and available CV-backed content. Inspected rendered home screens at 390px and 1440px in both themes. Refined heading line breaks, card headings/actions and section spacing after review. |
| Case studies | Implemented the three featured studies plus First Offer and CareBuzz using a shared template. Direct links and browser history passed for all five published routes. Friendly recovery and static 404 document verified. |
| Quality | Unit, lint, strict TypeScript, format, production build, Playwright, axe, dependency audit and Lighthouse checks run. See actual results below. |
| Delivery | Static Cloudflare Pages configuration, check-only GitHub Actions workflow, README, pinned multi-stage non-root Nginx Docker image and smoke checks completed. |

The repository was initially documentation-only. Work was validated incrementally, then committed as coherent local commits covering specifications, the application and its tests, and delivery. There is no configured deployment.

## Automated checks

| Check | Result |
| --- | --- |
| `pnpm format:check` | Passed |
| `pnpm lint` | Passed, no errors or warnings |
| `pnpm typecheck` | Passed |
| `pnpm test` | 5 tests in 2 files passed |
| `pnpm build` | Passed, six public HTML documents and 404.html generated |
| `pnpm test:e2e` | 15 tests passed, including four visual captures |
| `pnpm audit --registry=https://registry.npmjs.org` | 0 known vulnerabilities in the final complete dependency tree |

Initial build identified an unsupported font CSS entry; switched to the packaged Geist stylesheet and added the font license and Latin preload. Initial Vitest workers timed out on this Windows environment; the supported worker-thread pool with one reusable worker and a jsdom ResizeObserver test mock resolved this. Initial registry audit identified advisories. Updated React Router DOM to 7.18.8, Vite to 7.3.8, Vitest to 4.1.12 and TypeScript ESLint to 8.76.0 while retaining compatible stable major versions. The final frozen Docker build and production asset output succeeded.

Browser tests covered keyboard skip link and navigation, theme change/persistence and system preference, reduced motion, mobile Sheet close by Escape and link navigation, direct detail loads, browser back, all published project routes, invalid-slug recovery, and horizontal overflow at 320, 360, 390, 720, 768, 1024 and 1440px in both themes. A 720px effective viewport also exercises 200% reflow from 1440px; actual desktop browser zoom UI was not tested. Axe WCAG-tagged checks on the homepage and Fidaware in each theme found zero violations. A representative Nginx-hosted Chromium navigation, reload and theme persistence check reported no console or page errors.

Selected foreground/background contrast ratios (WCAG relative luminance calculation):

| Text pair | Light | Dark |
| --- | ---: | ---: |
| Foreground on background | 16.90:1 | 16.43:1 |
| Muted foreground on background | 6.70:1 | 10.18:1 |
| Primary text on background | 6.11:1 | 10.32:1 |
| Primary button label on button surface | 6.39:1 | 9.19:1 |

## Measured performance and SEO

Lighthouse 12.8.2 using Chromium 141 with default simulated mobile throttling, local production Nginx container, no remote assets:

| Measurement | Initial preview | Final isolated preview |
| --- | ---: | ---: |
| Performance | 90 | 89 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 63 | 63 |
| LCP | 2.6 s | 2.2 s |
| CLS | 0 | 0 |
| Total blocking time | 200 ms | 320 ms |

A final run concurrent with other build/browser processes returned performance 84, LCP 2.1s and TBT 520ms. The isolated rerun above better represents this local environment. The final performance score is one point below the aspirational 90 target. The LCP and CLS targets were met on the final local run. Production network and field INP measurements require a deployed URL and real visits.

The low local SEO score comes from intentional noindex metadata and blocked crawling while the production canonical origin is unknown. An isolated local build using the reserved test origin `https://portfolio.example` generated a valid six-URL sitemap, crawlable robots.txt and canonical metadata. Lighthouse SEO on that fixture scored 100 with crawlability passing. That temporary fixture was stopped and removed; the review preview uses the unconfigured noindex build.

The Windows production build reported initial JavaScript 387.50 kB uncompressed / 127.83 kB gzip and CSS 41.97 kB / 8.34 kB gzip. The Docker build produced JavaScript 387.72 kB / 127.91 kB gzip and CSS 40.70 kB / 8.17 kB gzip. Initial compressed JS is below the 200 kB target. One self-hosted variable Geist font family is used.

Local screenshot captures and reports are reproducible and excluded from Git. The Playwright captures cover home and Fidaware at 390px and 1440px in both themes. Reports are in `test-results/`.

## Local Docker smoke

- `docker build -t piyush-portfolio:local .` succeeded with a frozen install and pinned image digests.
- The final image ran on container port 8080 mapped to localhost 18080 (host port 8080 was already occupied). Nginx config test succeeded, process user `uid=101(nginx)`.
- Homepage and five case study direct URLs returned 200. Invalid project and missing asset returned 404.
- HTML returned `Cache-Control: no-cache`. A hashed JavaScript asset returned `Cache-Control: public, max-age=31536000, immutable`. Security headers, including CSP and frame restrictions, were present.
- The production container used the pre-paint theme initialization and normal browser navigation without console or page errors.
- The optional canonical fixture demonstrated robots/sitemap behavior; it was removed after verification.

## Remaining publishing inputs and verification

- Owner-approved public email and exact GitHub, LinkedIn and LeetCode links.
- Approved sanitized résumé PDF and real professional portrait if desired. The current preview renders without these optional fields. Their real file/link and portrait layout checks require the supplied assets.
- Reconfirm employment period and public project descriptions before launch. Only CV-backed entries approved for the local preview appear; the lab shows Kubernetes fundamentals. Personal GitOps specifics and additional personal projects require separate confirmation.
- Verify the actual Cloudflare Pages Free project, branch protection/checks, static-only build settings, HTTPS, canonical URL, live routes and asset/header behavior after publication approval.
- Configure the actual verified production URL in the production build environment and remeasure release SEO/performance on that host before announcing the link.

The preview is local only. No remote repository, hosting project, domain purchase or billing activation was performed.

