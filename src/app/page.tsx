import type { Metadata } from 'next'
import { HeroBanner } from '@/components/home/HeroBanner'
import { CategoryGrid } from '@/components/home/CategoryGrid'
import { FeaturedGuides } from '@/components/home/FeaturedGuides'
import { getFeaturedGuides } from '@/data/guides'

export const metadata: Metadata = {
  title: 'Subnautica 2 Wiki — Complete Survival Guide',
  description:
    'The most comprehensive Subnautica 2 wiki. Survival tips, crafting guides, creature database, biome maps, and story walkthroughs.',
  openGraph: {
    title: 'Subnautica 2 Wiki — Complete Survival Guide',
    description: 'The most comprehensive Subnautica 2 wiki. Survival tips, crafting guides, creature database, biome maps, and story walkthroughs.',
    url: '/',
  },
}

export default function HomePage() {
  const featured = getFeaturedGuides()

  return (
    <>
      <HeroBanner />
      <CategoryGrid />
      <FeaturedGuides guides={featured} />
    </>
  )
}
