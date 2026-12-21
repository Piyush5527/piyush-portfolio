import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { AppRoutes } from '@/app/AppRoutes'
import { publicPaths, findProject } from '@/lib/routes'
import { metadata, canonical } from '@/lib/metadata'
import { profile } from '@/content/profile'
import { site } from '@/content/site'

export { publicPaths, site }
export function render(path: string) {
  const project = path.startsWith('/work/') ? findProject(path.split('/')[2]) : undefined
  const notFound = path === '/404'
  return {
    html: renderToString(
      <ThemeProvider>
        <TooltipProvider>
          <StaticRouter location={path}>
            <AppRoutes />
          </StaticRouter>
        </TooltipProvider>
      </ThemeProvider>,
    ),
    metadata: {
      ...metadata(project),
      title: notFound ? 'Page not found | Piyush Jain' : metadata(project).title,
      url: notFound ? undefined : canonical(path),
      notFound,
    },
    person: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role,
      homeLocation: { '@type': 'Place', name: profile.location },
      ...(site.url ? { url: site.url } : {}),
      ...(profile.links.length ? { sameAs: profile.links.map((link) => link.href) } : {}),
    },
  }
}
