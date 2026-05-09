import type { MetadataRoute } from 'next'
import { guides } from '@/data/guides'

const BASE = 'https://subnautica2-wiki.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const guideEntries = guides.map((g) => ({
    url: `${BASE}/guides/${g.slug}`,
    lastModified: new Date(g.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    { url: BASE,          lastModified: new Date(), changeFrequency: 'weekly',  priority: 1 },
    { url: `${BASE}/guides`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    ...guideEntries,
  ]
}
