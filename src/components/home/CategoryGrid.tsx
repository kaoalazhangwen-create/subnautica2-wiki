import Link from 'next/link'
import { CATEGORY_META, type Category } from '@/types/guide'

const categories = Object.entries(CATEGORY_META) as [Category, typeof CATEGORY_META[Category]][]

export function CategoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex items-center justify-between mb-8">
        <h2 className="section-heading">Explore by Category</h2>
        <Link href="/guides" className="text-sm text-ocean-cyan hover:text-ocean-glow transition-colors">
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {categories.map(([key, meta]) => (
          <Link
            key={key}
            href={`/guides?category=${key}`}
            className="glass-card p-4 flex flex-col items-center text-center gap-2.5 hover:border-ocean-cyan/30 hover:bg-white/[0.07] transition-all duration-200 group"
          >
            <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
              {meta.icon}
            </span>
            <span className="text-sm font-semibold text-slate-200 group-hover:text-ocean-cyan transition-colors">
              {meta.label}
            </span>
            <span className="text-xs text-slate-500 leading-snug hidden sm:block">
              {meta.description}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
