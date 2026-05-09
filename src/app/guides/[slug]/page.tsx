import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { guides, getGuideBySlug, getRelatedGuides } from '@/data/guides'
import { CATEGORY_META, DIFFICULTY_META } from '@/types/guide'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { TableOfContents } from '@/components/guides/TableOfContents'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug)
  if (!guide) return {}

  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.tags,
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: `/guides/${guide.slug}`,
      type: 'article',
      publishedTime: guide.publishedAt,
      images: [{ url: guide.coverImage, width: 800, alt: guide.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
    },
  }
}

export default function GuideDetailPage({ params }: Props) {
  const guide = getGuideBySlug(params.slug)
  if (!guide) notFound()

  const related = getRelatedGuides(guide.relatedSlugs)
  const categoryMeta = CATEGORY_META[guide.category]
  const difficultyMeta = DIFFICULTY_META[guide.difficulty]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    image: guide.coverImage,
    author: { '@type': 'Organization', name: 'Subnautica 2 Wiki' },
    publisher: { '@type': 'Organization', name: 'Subnautica 2 Wiki' },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides' },
            { label: guide.title },
          ]}
        />

        <div className="mt-6 lg:grid lg:grid-cols-[1fr_280px] lg:gap-10">
          {/* ── Main content ── */}
          <article>
            {/* Cover */}
            <div className="relative h-52 sm:h-72 rounded-xl overflow-hidden mb-8">
              <Image
                src={guide.coverImage}
                alt={guide.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 720px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/70 via-transparent to-transparent" />
            </div>

            {/* Title & meta */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="category" value={guide.category} />
                <Badge variant="difficulty" value={guide.difficulty} />
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight leading-tight mb-4">
                {guide.title}
              </h1>

              <p className="text-slate-400 leading-relaxed mb-5">{guide.description}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pb-6 border-b border-white/[0.06]">
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {guide.readTime} min read
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {guide.publishedAt}
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Difficulty: {difficultyMeta.label}
                </span>
              </div>
            </div>

            {/* Sections */}
            <div className="space-y-10">
              {guide.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-20">
                  <h2 className="text-xl font-bold text-slate-100 mb-4 pb-2 border-b border-ocean-blue/40 flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-ocean-cyan inline-block" />
                    {section.title}
                  </h2>
                  <div
                    className="prose-ocean"
                    dangerouslySetInnerHTML={{ __html: section.content }}
                  />
                </section>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-10 pt-6 border-t border-white/[0.06]">
              <p className="text-xs text-slate-600 mb-3">Tags</p>
              <div className="flex flex-wrap gap-2">
                {guide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs bg-white/[0.04] border border-white/[0.08] text-slate-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Back link */}
            <div className="mt-8">
              <Link href="/guides" className="btn-secondary text-sm">
                ← Back to all guides
              </Link>
            </div>
          </article>

          {/* ── Sidebar ── */}
          <aside className="hidden lg:block">
            <div className="sticky top-20 space-y-6">
              {/* TOC */}
              <div className="glass-card p-5">
                <TableOfContents sections={guide.sections} />
              </div>

              {/* Related guides */}
              {related.length > 0 && (
                <div className="glass-card p-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Related Guides</p>
                  <ul className="space-y-3">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/guides/${r.slug}`}
                          className="flex items-start gap-3 group"
                        >
                          <div className="relative w-14 h-10 rounded-md overflow-hidden flex-shrink-0">
                            <Image
                              src={r.coverImage}
                              alt={r.title}
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-300 group-hover:text-ocean-cyan transition-colors line-clamp-2 leading-snug">
                              {r.title}
                            </p>
                            <Badge variant="category" value={r.category} className="mt-1" />
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Category info */}
              <div className="glass-card p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Category</p>
                <Link
                  href={`/guides?category=${guide.category}`}
                  className="flex items-center gap-3 group"
                >
                  <span className="text-2xl">{categoryMeta.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-slate-200 group-hover:text-ocean-cyan transition-colors">
                      {categoryMeta.label}
                    </p>
                    <p className="text-xs text-slate-600">{categoryMeta.description}</p>
                  </div>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
