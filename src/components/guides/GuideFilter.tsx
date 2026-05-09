'use client'

import { useState, useMemo } from 'react'
import { GuideCard } from './GuideCard'
import { CATEGORY_META, type Category, type Guide } from '@/types/guide'

const ALL_CATEGORIES = [
  { key: 'all', label: 'All', icon: '🌊' },
  ...Object.entries(CATEGORY_META).map(([key, meta]) => ({
    key,
    label: meta.label,
    icon: meta.icon,
  })),
] as const

export function GuideFilter({ guides }: { guides: Guide[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return guides.filter((g) => {
      const matchCat = activeCategory === 'all' || g.category === activeCategory
      const q = query.toLowerCase()
      const matchQ =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q))
      return matchCat && matchQ
    })
  }, [guides, activeCategory, query])

  return (
    <div>
      {/* Search */}
      <div className="relative mb-6">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="search"
          placeholder="Search guides by title or tag..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-200 placeholder-slate-600 text-sm focus:outline-none focus:border-ocean-cyan/50 focus:bg-white/[0.07] transition-colors"
        />
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap mb-8">
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 ${
              activeCategory === cat.key
                ? 'bg-ocean-cyan/15 border-ocean-cyan/50 text-ocean-cyan'
                : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-slate-200 hover:border-white/20'
            }`}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-xs text-slate-600 mb-5">
        <span className="text-slate-400 font-medium">{filtered.length}</span> guide{filtered.length !== 1 ? 's' : ''} found
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-slate-400 font-medium">No guides found</p>
          <p className="text-sm text-slate-600 mt-1">Try a different keyword or category</p>
          <button
            onClick={() => { setQuery(''); setActiveCategory('all') }}
            className="mt-4 text-sm text-ocean-cyan hover:text-ocean-glow transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
