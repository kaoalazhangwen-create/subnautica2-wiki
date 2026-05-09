import Link from 'next/link'

const footerLinks = [
  { href: '/',       label: 'Home' },
  { href: '/guides', label: 'Guides' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-ocean-darkest/60 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-2.5">
            <span className="text-xl">🌊</span>
            <div>
              <p className="font-bold text-slate-200 text-sm">Subnautica 2 Wiki</p>
              <p className="text-xs text-slate-500">Complete Deep-Sea Survival Guide</p>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-500 hover:text-ocean-cyan transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-xs text-slate-600 text-center sm:text-right">
            This is an unofficial fan wiki, not affiliated with Unknown Worlds Entertainment.<br />
            Subnautica 2 © Unknown Worlds Entertainment
          </p>
        </div>
      </div>
    </footer>
  )
}
