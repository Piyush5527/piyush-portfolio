# Deployment options and cost guardrails

Research date: 21 Dec 2026. Pricing/eligibility can change; review provider dashboard before enabling service. No provider was deployed or configured in this task.

## Final hosting decision — Cloudflare Pages Free
The owner selected Cloudflare Pages Free for long-term predictable zero-cost hosting. Deploy static Vite assets only. Do not create Workers, Pages Functions, other metered services or paid subscriptions. No guaranteed permanent free tier; preserve portable dist/ output to switch hosts if terms change. Default to the free pages.dev address; an inexpensive custom domain is optional and must be purchased independently with the owner's approval. Docker stays in the repository as a locally tested skill showcase/portability artifact, not the production runtime. Other providers below are research-only fallback options, not deployment tasks.

| Platform | Free allowance/terms | Docker | Main trade-off |
|---|---|---|---|
| Cloud Run request-based | 2M requests, 180k vCPU-s, 360k GiB-s/month based on us-central1 active pricing, shared by billing account | Yes | Metered compute/egress/build/registry, cold start; billing required |
| Vercel Hobby | 100 GB fast transfer, 1M CDN requests/month included; other quotas apply | Not arbitrary Docker | Easy git deploy/preview; quota may pause features; review plan permitted use |
| AWS Amplify (new Basic) | $0/month, 100 GB transfer and 1M requests, 5 vCPU-hours and 400 GB-hours hosting compute, plan allowances | Not arbitrary Docker | Limits may pause service; Basic-specific eligibility; older Hosting billing differs |
| Cloudflare Pages Free | Free/unlimited static asset requests (no functions invoked), 500 builds/month | No | Best static fit; Functions separately metered/limited; platform limits |

Cloud Run example (illustration, not a bill): 1,000 visits/mo x 10 uncached asset/document requests = 10,000 HTTP requests. Assume each request uses 100ms of billed time and no overlap, 1 vCPU/0.5 GiB: ~1,000 vCPU-s and 500 GiB-s. Actual billing includes startup/idle rules, concurrency, traffic, downloads and regional pricing. Compute may be covered; bandwidth, Artifact Registry, build and other charged services still matter. Do not guarantee ₹0. Budget alerts are notifications, not hard caps.

## Common static build
```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm preview
```
Build command pnpm build, output dist/, pinned Node version. Support deep links via host SPA fallback after real static files; prefer prerendered files if generated. Verify refresh and missing assets, actual 404 when host supports it. Do not apply aggressive caching to index.html; hashed assets immutable. Configure canonical URL, HTTPS, robots/sitemap, public deployment metadata.

## Optional Cloud Run + Docker (reference only; do not deploy)
Multi-stage Dockerfile: build with pinned Node image and pnpm, copy dist to an unprivileged static HTTP server (e.g. Nginx unprivileged on 8080). No Node dev server in production. Pin chosen image tags/digests after verification. Use configured PORT=8080 or make server listen on supplied PORT; default works on Cloud Run. Serve SPA fallback for routes, missing assets return 404, cache hashed assets, HTML no-cache, compression as appropriate. Health check GET / (or /healthz) with no external dependencies. Run as non-root.
```bash
docker build -t piyush-portfolio:local .
docker run --rm -p 8080:8080 piyush-portfolio:local
# Test http://localhost:8080 and direct work URLs first.
# After explicit authorization, with API/billing/Artifact Registry configured:
gcloud run deploy piyush-portfolio --source . --region asia-south1 \
  --allow-unauthenticated --port 8080 --cpu 1 --memory 512Mi \
  --min-instances 0 --max-instances 1 --concurrency 80 --timeout 30s
```
Confirm request-based billing and zero minimum instances in console, verify region-specific free-tier discount/cost. Mumbai is a reasonable latency choice for India; free-tier valuation based on us-central1, not identical price. Deploy from source with Dockerfile invokes Cloud Build and Artifact Registry; clean old image tags/revisions with appropriate retention. Don't create Cloud Load Balancer/VPC connector for this simple site by default. Set billing alert at a small desired threshold, restrict deployment access, monitor cost/egress, keep max instances low, and know how to disable public traffic or remove service. Max instances is not a hard financial cap. Check logs and public URL; no credentials in repo. Optional GitHub Actions workload identity federation (no long-lived JSON keys) for continuous delivery after setup. Document rollback to previous revision.
Footer after verification: “Hosted on Google Cloud Run · Docker” optionally region and link to public deployment architecture. Never expose billing/project identifiers, service account keys, environment secrets or internal logs.

## Vercel
Import GitHub repository; Vite preset; pnpm build/dist. Configure SPA fallback via documented vercel.json rewrite if using client routes; avoid catching missing assets where feasible. Preview on branches, main production. Set site URL and provider build config. Hobby plan is appropriate for personal use subject to terms; review if portfolio becomes freelance/commercial marketing. Exceeding limits may pause usage. No Docker container deployment on this path.

## AWS
Prefer Amplify Basic (new pricing page), if offered to your account; choose correct plan before creating resources. Git integration, static artifact dist, redirects/rewrites for SPA, custom domain optional. New Basic says no Amplify overage charges and pauses at allowance; other AWS services bill independently. Older Amplify Hosting pay-as-you-go/free-tier terms differ, so do not assume they are same product/plan. AWS account Free plan for new users can expire after 6 months or credits depletion, separate from Amplify plan. Verify account/service eligibility, costs and lifespan. S3+CloudFront can work but has separate billing/setup; skip for P0 unless practicing AWS infrastructure.

## Cloudflare Pages — implementation and release checklist
1. Push code to GitHub after removing private data. Establish branch protection and required GitHub Actions checks (lint, typecheck, tests, build). Do not run paid CI workloads unnecessarily.
2. In Cloudflare Workers & Pages, create a Pages project via Git integration; select the GitHub repository. Production branch: main. Framework preset: React (Vite); build command: pnpm build; output: dist; root: repository root. Pin Node and package manager versions consistent with lockfile. Authorize only the repo access required.
3. Use Cloudflare Pages Free only. No Functions directory, Worker scripts, paid add-ons or runtime API calls. Test production preview/branch deployments and confirm no runtime functions are invoked. Static asset requests are free under documented terms; 500 builds/month included. Respect future provider changes.
4. Support direct route refresh: Cloudflare Pages serves its SPA fallback when no top-level 404.html exists; use client-side not-found UI in that configuration. If prerendering, verify clean route output and actual 404 behavior; avoid catch-all redirects that hide missing assets. Test valid paths, invalid slugs, CSS/JS and resume PDF. Configure public/_headers for suitable CSP, referrer policy, frame policy, MIME protection; test theme initialization and caching. Never cache HTML immutably.
5. Use the verified production pages.dev URL for canonical/OG/sitemap until an actual custom domain is connected. Set public build config for the deployment label only after verification. Footer: “Hosted on Cloudflare Pages”; Docker may be mentioned separately as local build support.
6. Optional domain: owner shops for low total initial cost and low renewals. Do not buy or transfer any domain without approval. No hosting plan, email or SSL upsell is required. Once purchased, add it under Pages Custom domains and follow the provider's DNS instructions (apex domains require Cloudflare DNS; external subdomains may use CNAME). Verify certificate and redirect to one canonical hostname. Update canonical URL and sitemap at build time. Domain registration is a separate recurring cost; the free pages.dev URL remains a viable option.
7. Confirm HTTPS, deployed route refresh, all asset downloads, resume/social URLs and both themes. Document rollback to an available previous production deployment. Never publish before owner approves public content. Do not assume automatic CI and Cloudflare builds are gated unless branch protection and build settings enforce it.

Official Pages docs: https://developers.cloudflare.com/pages/framework-guides/deploy-a-vite3-project/ ; https://developers.cloudflare.com/pages/configuration/custom-domains/ ; https://developers.cloudflare.com/pages/configuration/headers/ ; https://developers.cloudflare.com/pages/configuration/serving-pages/

## Optional additional option
GitHub Pages: good for simple static projects; path base and deep-link routing require care. Prefer above options for this portfolio and keep static artifact portable.

## Official references
- https://cloud.google.com/run/pricing (request-based quotas and regional pricing)
- https://vercel.com/docs/plans/hobby
- https://vercel.com/docs/limits/fair-use-guidelines
- https://aws.amazon.com/amplify/pricing/ (new plan)
- https://aws.amazon.com/amplify/amplifyhosting/ (legacy hosting terms)
- https://aws.amazon.com/free/ (account plan separate)
- https://developers.cloudflare.com/pages/functions/pricing/
- https://developers.cloudflare.com/pages/platform/limits/
