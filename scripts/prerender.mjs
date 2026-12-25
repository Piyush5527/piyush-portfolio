import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { publicPaths, render, site } from '../.prerender/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const mainFont = (await readdir('dist/assets')).find((name) =>
  /^public-sans-variable-.*\.woff2$/.test(name),
)
const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
for (const path of [...publicPaths, '/404']) {
  const { html, metadata, person } = render(path)
  // React emits image preloads beside the markup; they are only useful early, in the head.
  const imagePreloads = html.match(/<link rel="preload"[^>]*>/g) ?? []
  const tags = [
    ...(mainFont
      ? [
          '<link rel="preload" href="/assets/' +
            mainFont +
            '" as="font" type="font/woff2" crossorigin>',
        ]
      : []),
    ...imagePreloads,
    '<title>' + escape(metadata.title) + '</title>',
    '<meta name="description" content="' + escape(metadata.description) + '">',
    '<meta property="og:title" content="' + escape(metadata.title) + '">',
    '<meta property="og:description" content="' + escape(metadata.description) + '">',
    ...(metadata.url
      ? [
          '<link rel="canonical" href="' + escape(metadata.url) + '">',
          '<meta property="og:url" content="' + escape(metadata.url) + '">',
        ]
      : []),
    ...(metadata.notFound || !site.url ? ['<meta name="robots" content="noindex">'] : []),
    '<script type="application/ld+json">' +
      JSON.stringify(person).replaceAll('<', '\\u003c') +
      '</script>',
  ].join('\n    ')
  const body = html.replace(/<link rel="preload"[^>]*>/g, '')
  const result = template
    .replace('<!--page-metadata-->', tags)
    .replace(
      '<div id="root"></div>',
      '<div id="root" data-prerendered="' + path + '">' + body + '</div>',
    )
  const destination = path === '/404' ? 'dist/404.html' : join('dist', path.slice(1), 'index.html')
  await mkdir(dirname(destination), { recursive: true })
  await writeFile(destination, result)
}
if (site.url) {
  const urls = publicPaths
    .map((path) => '<url><loc>' + escape(new URL(path, site.url).href) + '</loc></url>')
    .join('')
  await writeFile(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls +
      '</urlset>',
  )
  await writeFile(
    'dist/robots.txt',
    'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', site.url).href + '\n',
  )
} else {
  await writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n')
}
console.log('Prerendered ' + publicPaths.length + ' public pages and 404.html')
