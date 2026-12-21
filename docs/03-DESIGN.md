# Design system — editorial engineering portfolio

## Creative direction
Original minimalist, recruiter-friendly, confident and modern. Think editorial typography + carefully spaced engineering case studies, not a terminal gimmick or neon SaaS dashboard. Design the page as a coherent story, avoid huge empty hero, decorative numbering, fake status pills, generic stock photos and repeated headings.

Light: warm off-white background, near-black ink, subtle neutral border, white raised surfaces, deep emerald/teal accent.
Dark: deep charcoal background, warm near-white ink, neutral charcoal surfaces, muted border, brighter teal accent.
Use official shadcn semantic tokens (--background, --foreground, --card, --muted, --border, --primary, --ring, etc.) with OKLCH colors or generated preset. Verify WCAG contrast on both themes. Sample palette intent: light #FAFAF8 / #171918 / #166B5B; dark #111413 / #F2F3F1 / #65D6B6. Do not rely on hex alone; map to semantic tokens and verify contrast.
Typography: Geist or Inter variable self-hosted with license, system fallback. Mono only for code/technical metadata; strong heading hierarchy and readable 16px base. One accent color, subtle borders, minimal shadows.
Use Lucide icons sparingly, familiar labels and consistent icon weights.

## Layout
Max container ~1120–1200px, horizontal 20px mobile / 40–64px desktop, spacing scale 4/8/12/16/24/32/48/64/96. Responsive grids using Tailwind; no fixed heights for text cards. Desktop hero: left-aligned concise copy + owner-supplied real professional portrait on right. Use a balanced responsive crop (roughly 4:5), subtle border and restrained surface treatment; never invent a portrait. While missing, use a typography-only layout without empty frame. Mobile: portrait placed alongside/after introduction as space allows. Mobile stacked, CTAs wrap. Main h1 ~clamp(2.5rem,5vw,4.5rem). Section titles ~2rem. Main copy width ~64ch.

Featured work: 1 column mobile, 2–3 desktop; top project may span more space only if meaningful. Cards show title, context, contribution, short stack, action; use Card with subtle hover (border, background; no movement required).
Career: simple timeline using semantic ordered list + Separator. No fancy custom timeline controls.
Skills: readable grouped list or small collection of Badge tokens, with descriptive categories; no radar charts.
Case studies: narrow reading column, clear labels, relevant diagrams, callouts only for meaningful constraints. On desktop a small sticky local navigation may be useful; mobile collapses to normal links.
Lab: cards or compact article rows; visually distinguish learning vs professional with plain, honest text and optional Badge only when useful.
Contact: compact clear CTA, avoid giant form unless functional.
Header: name/wordmark, 4–5 links max and visible theme control, mobile Sheet.
Footer: clear factual deployment note e.g. “Hosted on Cloudflare Pages” only if true; link to engineering details if available.

## Exact shadcn composition matrix
| Use | Official shadcn primitive | Domain composition |
|---|---|---|
| Main CTA, resume, external links | Button (asChild or preset's supported composition API) | ActionLink |
| Theme control | Button icon + Tooltip | ThemeToggle |
| Mobile navigation | Sheet, SheetContent, SheetTitle | MobileNav |
| Featured/other projects | Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter | ProjectCard |
| Skills/status | Badge | SkillBadge / ProjectStatus |
| Work filter | ToggleGroup or Tabs (select one) | WorkFilter |
| Case-study disclosures if justified | Accordion | CaseStudyAccordion |
| Global search P1 | Command + Dialog | CommandPalette |
| Contact copy feedback | Sonner / toast + accessible status | CopyEmailButton |
| Separators | Separator | normal use |
| Profile if real photo | Avatar | ProfileAvatar |
| Loading only if actually asynchronous | Skeleton | relevant wrapper |
| Error/important note | Alert | optional error boundary UI |
| Theme system preference if extra settings | DropdownMenu | optional theme options |
| Contact form only if approved backend | Input, Textarea, Button, Field/Label | ContactForm |

Install only used components. Use official CLI implementation, do not copy a third-party look or reinvent behavior. Confirm APIs against the generated version; use Tailwind classes via cn() to style compositions. Native HTML semantic elements remain necessary. Avoid Card for every section; space and hierarchy can group content.

## Motion and affordance
Use CSS transitions 120–200ms on hover/focus and theme colors; no scroll hijacking, autoplay, cursor effects, parallax or continuous animation. Reduced-motion disables nonessential animations and smooth scrolling. Focus visible on all interactive elements, generous 44px targets. Tooltip never the only label. No color-only status. Real images only if approved; use compressed WebP/AVIF with dimensions and alt text. No fabricated project thumbnails. Prefer an original diagram or typographic layout.

## Theme behavior
Use ThemeProvider with light/dark preference and system initialization. Put minimal pre-paint script in index.html (respect CSP) to apply root class before rendering and set color-scheme. Use one localStorage key. Toggle immediately changes root and stores choice; listen to system change only if no explicit preference (or optional system selection). Handle blocked storage safely. Theme toggle uses accessible name reflecting action. Avoid separate theme-specific components.
