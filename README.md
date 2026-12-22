# Piyush Jain — engineering portfolio

Recruitment-focused portfolio implemented with React, strict TypeScript, Vite, Tailwind CSS v4 and official shadcn/ui Radix components. The site is generated as static HTML and bundled assets.

## Local development

Use Node 24.11.1 and pnpm 10.28.2.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Visit the local URL printed by Vite. To inspect the production output:

```bash
pnpm build
pnpm preview
```

## Quality checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
pnpm audit --registry=https://registry.npmjs.org
```

The Playwright suite covers navigation, keyboard behavior, persisted/system theme, responsive layouts, accessibility checks and desktop/mobile visual captures. Reference the local validation report in [docs/08-VALIDATION.md](docs/08-VALIDATION.md).

## Content and structure

- `src/content/` holds typed profile, career, skills, education and published project data.
- `src/features/home/` and `src/features/work/` compose the shared layout and UI primitives.
- `src/components/ui/` contains components generated via the official shadcn CLI.
- `src/entry-server.tsx` and `scripts/prerender.mjs` generate the home page, each published detail page and a 404 document during the build. The browser adds client routing and interactivity.
- `dist/` is the portable static output. Vite's server build is temporary in `.prerender/` and is excluded from deployment.

New published case studies use the typed project contract and shared template. Only approved content should be added to the project data.

The owner-supplied portrait, verified résumé profile links and sanitized résumé are configured in `src/content/profile.ts`. Approved media is stored in `public/images/` and `public/resume/`. The downloadable résumé has both email and telephone removed at the owner's request. The self-hosted Public Sans variable font uses the SIL Open Font License included at `public/public-sans-license.txt`.

## Static hosting configuration

The target is Cloudflare Pages Free. Prepare the project only after the owner has approved the content and publication.

- Framework preset: React (Vite)
- Production branch: `main`
- Build: `pnpm build`
- Output: `dist`
- Node: `24.11.1` and pnpm: `10.28.2`
- Keep the deployment static and use the free `pages.dev` address.
- Set `VITE_SITE_URL` to the verified HTTPS canonical origin in the production environment. The build writes a sitemap and crawlable robots.txt only when this value is supplied. Unconfigured builds include noindex metadata and disallow crawling.
- Branch preview builds should have the canonical setting omitted. Cloudflare also applies noindex headers to preview URLs by default.
- `public/_headers` sets security and cache headers. The physical page directories and top-level `404.html` allow deep links and a real 404 on compatible hosts.
- After approval and deployment, verify HTTPS, headers, direct case study URLs, missing routes/assets, canonical/sitemap, approved profile/resume links and both themes. Confirm the static Free plan and then set the verified hosting label in `src/content/site.ts`.
- Keep branch protection and the check-only GitHub Actions workflow in place before enabling production builds. Roll back via the Pages deployment history if necessary.

See the [Cloudflare Pages Vite guide](https://developers.cloudflare.com/pages/framework-guides/deploy-a-vite3-project/), [header configuration](https://developers.cloudflare.com/pages/configuration/headers/) and [static routing](https://developers.cloudflare.com/pages/configuration/serving-pages/).

## Docker portability

The multi-stage Dockerfile builds the same static assets and serves them using Nginx unprivileged on port 8080. The image versions are pinned by verified digests.

```bash
docker build -t piyush-portfolio:local .
docker run --rm -p 127.0.0.1:18080:8080 piyush-portfolio:local
```

Visit `http://127.0.0.1:18080/` and a detail URL such as `/work/fidaware`. Port 18080 avoids conflicts with other services. The runtime is non-root, HTML is revalidated, and hashed assets use immutable caching.

The Docker image is for local portability testing. The production deployment is static Cloudflare Pages.
