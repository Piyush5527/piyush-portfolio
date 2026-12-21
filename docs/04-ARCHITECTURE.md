# Technical architecture

## Stack
React 19-compatible stable, TypeScript strict, Vite, Tailwind CSS v4 with @tailwindcss/vite, shadcn/ui official Vite scaffold (Radix preset), Lucide, React Router for routes, pnpm (corepack/package manager pinned). Verify supported versions when scaffolding; avoid alpha dependencies. Vitest + React Testing Library + user-event; Playwright for critical browser flows; ESLint + Prettier. GitHub Actions for checks; Cloudflare Pages Git integration for static deployment on main. No runtime backend for P0, no Pages Functions or Workers. Keep Docker only as an independently tested local portability artifact.
Official setup: https://ui.shadcn.com/docs/installation/vite and https://ui.shadcn.com/docs/dark-mode/vite . Use the generated config instead of blindly applying old Tailwind v3 directions.
Keep static host output dist/ portable. Do not install Zustand or TanStack Query simply to show them: local view state and context suffice; those tools belong only where justified in future genuine data use. Form validation with Zod/RHF is optional if a real contact endpoint is approved.

## Proposed repository structure
```text
portfolio/
  AGENTS.md
  docs/01-PRODUCT.md ... 07-EXECUTION.md
  public/
    favicon.svg
    robots.txt
    _headers                   # Cloudflare Pages static security/cache headers
    resume/                    # approved PDF only
    images/                    # approved optimized media, including user-provided portrait
  src/
    app/
      App.tsx                  # providers + routing, no sections
      AppRoutes.tsx
    components/
      ui/                      # official shadcn generated primitives
      layout/
        SiteHeader.tsx
        DesktopNav.tsx
        MobileNav.tsx
        SiteFooter.tsx
        PageContainer.tsx
        PageLayout.tsx
      shared/
        SectionHeading.tsx
        ActionLink.tsx
        ThemeToggle.tsx
    features/
      home/
        HomePage.tsx
        components/
          HeroSection.tsx
          FeaturedWorkSection.tsx
          ExperienceSection.tsx
          SkillsSection.tsx
          LabSection.tsx
          EducationSection.tsx
          ContactSection.tsx
      work/
        WorkDetailPage.tsx
        components/
          ProjectCard.tsx
          ProjectGrid.tsx
          ProjectStatus.tsx
          CaseStudySection.tsx
      lab/
        LabDetailPage.tsx
      navigation/
        CommandPalette.tsx     # P1
    content/
      profile.ts
      experience.ts
      projects.ts
      skills.ts
      education.ts
      site.ts
    providers/
      ThemeProvider.tsx
      theme-context.ts
    hooks/
      useTheme.ts
      useActiveSection.ts
    lib/
      utils.ts                # shadcn cn()
      metadata.ts
      routes.ts
    types/
      portfolio.ts
    styles/
      index.css
    pages/
      NotFoundPage.tsx
    main.tsx
  tests/
    setup.ts
    e2e/
  .github/workflows/ci.yml
  Dockerfile
  nginx.conf
  .dockerignore
  .env.example
  components.json
  package.json
  pnpm-lock.yaml
  vite.config.ts
  README.md
```
Only create files that have a use; co-locate tests if clearer. Feature imports may use shared primitives/content/types, not import other feature internals; extract genuinely shared elements. Use @ alias consistently in tsconfig and Vite. Keep one primary export per component file; named exports by default, React lazy default adapters if needed. No barrel exports that create circular dependencies. Generated shadcn files may expose multiple primitive exports; do not split them.

## Typed content contract
```ts
export type ProjectCategory = 'professional' | 'personal' | 'lab';
export type ProjectStatus = 'production' | 'prototype' | 'learning' | 'concept';
export interface ExternalLink {
  label: string;
  href: string;
}
export interface CaseStudySection {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
}
export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  role?: string;
  stack: readonly string[];
  contributions: readonly string[];
  sections: readonly CaseStudySection[];
  links?: readonly ExternalLink[];
  featured?: boolean;
  published: boolean;
}
export interface SkillGroup {
  name: string;
  level: 'primary' | 'additional' | 'learning';
  skills: readonly string[];
}
export interface DeploymentInfo {
  provider?: string;
  region?: string;
  commit?: string;
  deployedAt?: string;
  verified: boolean;
}
```
Use satisfies readonly Project[] and semantic types; never render unpublished entries or routes in public builds. Reject duplicate slugs and invalid unsafe URLs in build/test. Use ids/slug stable keys, not array index. Public resume/link fields optional; omit UI when missing. Store unpublished private information outside repository; do not ship it in client bundle.

## Component design
Presentational components accept typed props; route components load local content and compose sections. Domain components use shadcn primitives. Keep styling variants centralized using cva when genuinely needed; use cn() for composition. No redundant custom button/input primitives. Prefer composition over generic mega-components. Lift only shared state. Memoize only when measured bottleneck; no premature abstractions.
Use route metadata and canonical URL generation from site config. Build sitemap only from published routes. Ensure static prerender of key routes for SEO where practical (see 05). Router handles invalid slugs gracefully. Use document title and focus restoration on route navigation; browser back works. Anchors preserve keyboard behavior and scroll offset.
External links use safe href and rel where opening new tabs. No dangerouslySetInnerHTML for content. Never put secrets in VITE_* (public bundle). Optional build-time public provider metadata must be correct for target; fallback omit.
