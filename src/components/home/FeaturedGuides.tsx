import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/Badge'
import type { Guide } from '@/types/guide'

export function FeaturedGuides({ guides }: { guides: Guide[] }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-white/[0.06]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="section-heading">Featured Guides</h2>
          <p className="text-sm text-slate-500 mt-1">Editor picks to get you started</p>
        </div>
        <Link href="/guides" className="text-sm text-ocean-cyan hover:text-ocean-glow transition-colors">
          All guides →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="glass-card overflow-hidden hover:border-ocean-cyan/30 hover:-translate-y-0.5 transition-all duration-200 group flex flex-col"
          >
            {/* Cover */}
            <div className="relative h-44 overflow-hidden">
              <Image
                src={guide.coverImage}
                alt={guide.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/80 to-transparent" />
              <div className="absolute top-3 left-3">
                <Badge variant="category" value={guide.category} />
              </div>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-semibold text-slate-100 text-sm leading-snug mb-2 group-hover:text-ocean-cyan transition-colors line-clamp-2">
                {guide.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 flex-1">
                {guide.description}
              </p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.06]">
                <Badge variant="difficulty" value={guide.difficulty} />
                <span className="text-xs text-slate-600 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {guide.readTime} min read
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
