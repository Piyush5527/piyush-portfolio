# Local implementation and validation — 21 Dec 2026

## Professional design and performance refinement — 25 Dec 2026

- Unified the visual system: one corner radius, one card treatment, a calmer type scale and refined neutral tokens in both themes. Home sections share one `Section` component with a side heading rail on wide screens. The hero has a smaller portrait and a factual summary strip built from existing content. Case studies keep project facts in a sticky side panel. Public copy, routes and interactions are retained.
- At the owner's request, the role text pause button was removed (the animation still stops under reduced motion) and Kubernetes moved from learning to the known tools, leaving GCP and OCI as current learning.
- Prerendered pages now hydrate in place instead of being discarded and rendered again. Theme, season and year use hydration-safe snapshots. The portrait preload moved to the document head, and framework code is split into a separately cached chunk.
- Formatting, lint, typecheck, 6 unit tests, 23 Playwright tests (including axe in both themes and a new hydration check) and the static build passed. Local Chromium layout shift was at most 0.0009. Docker and Lighthouse were not rerun for this change.

## Seasonal atmosphere and skills update — 22 Dec 2026

- Subtle decorative CSS particles follow the local calendar: winter snow (December–February), summer sunlight (March–May), rainy season (June–September) and autumn leaves (October–November). The header sparkle button pauses and hides the particles, remembers the preference locally, and respects reduced motion. Particle positions are distributed deterministically and no animation library or network request is required.
- Skills now have a prominent icon-based primary stack, three logical additional-technology groups, and a distinct learning section. Existing skills and learning status are preserved. The grouping draws on the category-based presentation in [DevDaniels](https://devdaniels.com/), [Kevin Lin](https://www.kevinlinportfolio.com/portfolio) and [Riley Jordan](https://www.rileyj.co.uk/).
- The browser review inspected hero and skills in both themes plus the mobile skills layout. The final refinements diversify particle starting positions, increase the smaller skill labels, and avoid a distracting focus outline around a programmatically focused section.
- Six unit tests and all 20 Playwright tests passed, including four simulated seasons, the persistent toggle, reduced motion, grouped skills, 320px enlarged-text reflow and axe checks in both themes. Formatting, lint, typecheck, static build and final Docker build passed. The Docker preview responded at http://127.0.0.1:18080/. Initial JavaScript was approximately 131 kB gzip. The final browser captures for each season and the skills section are in `test-results/seasonal-review/`.
- Interactive refinement: snow, rain and leaves are repelled by nearby mouse/pen pointers and attracted while the primary button is held. Independent CSS translation eases particles back to their natural paths. Summer particles have warm glows and paired soft shadows. The lightweight interaction uses batched animation-frame transforms and respects the saved pause preference and reduced motion. All 21 Playwright tests and six unit tests passed, including simulated seasonal pointer interactions, return motion and summer shadows. The production browser smoke check reported no page errors, and visual captures are in `test-results/interactive-particles/`.
- The header now includes an official shadcn dropdown with Auto, Winter, Summer, Rainy season and Autumn modes. The selection persists independently of the animation pause setting. Auto follows the local calendar and refreshes while the page is open. All 22 Playwright tests and six unit tests passed, including manual switching on mobile, reload persistence, keyboard selection, automatic month changes and responsive layout. Typecheck, lint, local static build and Docker build passed. The rebuilt local preview at http://127.0.0.1:18080/ was checked in the browser.
- Particle visuals were refined with six-point snow crystals, soft snow flecks, drifting veined leaf silhouettes, tapered rain streaks and richer sunlight glows. Size, speed and opacity vary by particle, and seasonal colors adapt to the light and dark palettes. The existing count limits, pointer interactions, reduced-motion behavior and pause control are preserved. All 22 Playwright tests and six unit tests passed; lint, typecheck, local static build and Docker build passed. Chromium screenshots for all four effects at 390px and 1440px in both themes are in `test-results/realistic-particles/`.
- Current seasonal design (owner revision): restored the original small, translucent snow dots and leaf shapes. Snow is automatic in December–February, leaves in October–November, and particles are absent during March–September. Removed the manual selector and summer/rain effects. The pause control appears during active months, and cursor attraction and repulsion remain available. The calendar ignores previously saved manual selections. All 22 Playwright tests and six unit tests passed, along with typecheck, lint and the static and Docker builds. Desktop and mobile captures of both active seasons and an off-season date in both themes are in `test-results/seasonal-restored/`.

## Portfolio redesign — 22 Dec 2026

The owner requested the Taste frontend design workflow and supplied a portrait and résumé. The design audit identified an underused right side of the introductory layout, equal-weight project cards, badge-heavy skills, and an inactive contact panel. The revised design uses the supplied portrait, self-hosted Public Sans, warm paper and charcoal surfaces, and a restrained teal accent. The first case study has an expanded editorial treatment, additional work has a compact project index, and the skills and contact sections use clearer labels and actions. Existing case study content, route patterns, theme persistence, keyboard navigation and static hosting behavior are retained.

The three peer references reviewed for information hierarchy were [Brittany Chiang](https://brittanychiang.com/), [Tania Rascia](https://tania.dev/) and [Josh W. Comeau](https://www.joshwcomeau.com/about-josh/). Only general content and layout relationships informed the original design.

The supplied photograph was cropped to 608 × 760 pixels to focus on the owner and exclude surrounding workplace signage. The responsive WebP variants are 34.7 kB at 608px and 21.9 kB at 384px. The original résumé remains outside the repository. A sanitized, searchable one-page PDF removes the email and telephone, retains the original layout and preserves its three professional profile hyperlinks. Its text, link annotations, rendered page and document streams were checked. The LinkedIn, GitHub and LeetCode targets are taken directly from that résumé. The owner explicitly requested that email and phone remain private.

Validation of the redesigned site:

- `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test` (5 passed) and `pnpm build` passed.
- Playwright passed 17 tests. This includes verified portrait rendering, a valid local PDF response, profile link targets, no email or telephone links, all five case study routes, theme behavior, navigation, 404 recovery, no horizontal overflow at seven viewport widths and a 320px viewport with enlarged 32px text.
- Axe found zero violations on the home and case study pages in both themes. Primary and muted text contrast on the backgrounds measures 7.05:1 and 6.59:1 in light mode, and 10.40:1 and 9.79:1 in dark mode.
- Taste's full browser review on the Nginx production preview covered 1440, 390, 1024, 768 and 320px, including enlarged text and reduced motion. The revised layout resolved the initial reflow issue. The three-line headline was retained at typical desktop width to preserve the approved wording, a readable scale and the portrait composition.
- Reviewed the final homepage and representative case study in desktop and mobile light/dark captures. Adjusted the mobile action grouping, headline wrapping, enlarged-text reflow, project card spacing, timeline border and case study separators.
- The rebuilt non-root Docker image served the home, published detail, portrait and PDF with HTTP 200 and the missing route with HTTP 404. The local container is available at http://127.0.0.1:18080/.
- The first mobile Lighthouse run scored 85 performance, with the portrait identified as the largest paint element. Responsive compression and `srcset` reduced the portrait transfer size. The isolated final run scored 95 performance, 100 accessibility and 100 best practices. LCP was 2.3s, CLS 0 and total blocking time 170ms. SEO scored 66 on the intentionally non-indexable local build. The final Chromium smoke check chose the 384px portrait at a 390px viewport, found eight homepage sections and recorded zero console or page errors. The final JavaScript bundle was 128.17 kB gzip on Windows and 128.26 kB gzip in Docker.

The final screenshot captures are in `test-results/playwright/` and the Taste audit overview and full-page comparison are in `.taste-skill/look/final-home/`. Both directories are ignored by Git. Production publication still requires the owner's approval and the verified canonical URL.

## Previous implementation baseline — 21 Dec 2026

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

