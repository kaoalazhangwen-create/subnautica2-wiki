import type { Metadata } from 'next'
import { guides } from '@/data/guides'
import { GuideFilter } from '@/components/guides/GuideFilter'

export const metadata: Metadata = {
  title: 'All Guides',
  description: 'Browse all Subnautica 2 guides — survival tips, crafting, creatures, biomes, and story walkthroughs.',
  openGraph: {
    title: 'All Guides | Subnautica 2 Wiki',
    description: 'Browse all Subnautica 2 guides — survival tips, crafting, creatures, biomes, and story walkthroughs.',
    url: '/guides',
  },
}

export default function GuidesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-100 tracking-tight mb-2">All Guides</h1>
        <p className="text-slate-500">
          Everything you need to survive the deep — from beginner basics to endgame challenges
        </p>
      </div>

      <GuideFilter guides={guides} />
    </div>
  )
}
