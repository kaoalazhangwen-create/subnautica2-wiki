import Link from 'next/link'

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 30% 50%, rgba(0,212,255,0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 70% 20%, rgba(37,99,235,0.2) 0%, transparent 50%)
          `,
        }}
      />
      {/* Animated bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-ocean-cyan/20 animate-pulse-slow"
            style={{
              width:  `${20 + i * 15}px`,
              height: `${20 + i * 15}px`,
              left:   `${10 + i * 11}%`,
              top:    `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.4}s`,
              opacity: 0.3 - i * 0.02,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ocean-cyan/30 bg-ocean-cyan/5 text-ocean-cyan text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-ocean-cyan animate-pulse" />
            Deep-Sea Survival Guide · Regularly Updated
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-100 tracking-tight leading-tight mb-6">
            Conquer the Deep.<br />
            <span className="text-ocean-cyan">Start Here.</span>
          </h1>

          <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
            The most comprehensive Subnautica 2 wiki. Whether you just crash-landed on
            Planet 4546B or you&apos;re diving into the void, we&apos;ve got everything you need.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/guides" className="btn-primary">
              Browse All Guides
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/guides?category=survival" className="btn-secondary">
              Survival Basics
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/[0.06]">
            {[
              { value: '5+',    label: 'Guides' },
              { value: '6',     label: 'Categories' },
              { value: 'Always', label: 'Updating' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-ocean-cyan">{stat.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
