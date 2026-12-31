import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'
import { alternates, pages } from '@/portfolio/pages.mjs'

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(page => {
    const paths = page.key === 'inicio' ? ['/', ...page.paths] : page.paths
    const languages = alternates(page, SITE_URL)
    return paths.map(path => ({ url: SITE_URL + path, alternates: { languages } }))
  })
}
