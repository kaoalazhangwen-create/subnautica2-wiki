import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/Badge'
import type { Guide } from '@/types/guide'

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="glass-card overflow-hidden hover:border-ocean-cyan/30 hover:-translate-y-0.5 transition-all duration-200 group flex flex-col"
    >
      {/* Cover image */}
      <div className="relative h-40 overflow-hidden">
        <Image
          src={guide.coverImage}
          alt={guide.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/80 to-transparent" />
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          <Badge variant="category" value={guide.category} />
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <h2 className="font-semibold text-slate-100 text-sm leading-snug mb-2 group-hover:text-ocean-cyan transition-colors line-clamp-2">
          {guide.title}
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 flex-1">
          {guide.description}
        </p>

        {/* Footer meta */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.06]">
          <Badge variant="difficulty" value={guide.difficulty} />
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {guide.readTime} min read
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
