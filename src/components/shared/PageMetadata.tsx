import { useEffect } from 'react'
import { canonical, metadata } from '@/lib/metadata'
import type { Project } from '@/types/portfolio'

function setMeta(attribute: 'name' | 'property', name: string, content?: string) {
  const existing = document.head.querySelector<HTMLMetaElement>(
    'meta[' + attribute + '="' + name + '"]',
  )
  if (!content) {
    existing?.remove()
    return
  }
  const element = existing ?? document.createElement('meta')
  element.setAttribute(attribute, name)
  element.content = content
  if (!existing) document.head.append(element)
}

export function PageMetadata({
  path,
  project,
  notFound = false,
}: {
  path: string
  project?: Project
  notFound?: boolean
}) {
  useEffect(() => {
    const data = metadata(project)
    const title = notFound ? 'Page not found | Piyush Jain' : data.title
    const url = notFound ? undefined : canonical(path)
    document.title = title
    setMeta('name', 'description', data.description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', data.description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'robots', notFound || !canonical('/') ? 'noindex' : undefined)
    const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (url) {
      const element = existing ?? document.createElement('link')
      element.rel = 'canonical'
      element.href = url
      if (!existing) document.head.append(element)
    } else existing?.remove()
  }, [path, project, notFound])
  return null
}
