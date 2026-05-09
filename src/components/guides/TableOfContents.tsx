'use client'

import { useEffect, useState } from 'react'
import type { GuideSection } from '@/types/guide'

export function TableOfContents({ sections }: { sections: GuideSection[] }) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-20% 0% -70% 0%' }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  return (
    <nav aria-label="Table of Contents">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Contents</p>
      <ul className="space-y-1">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={`block text-sm py-1 pl-3 border-l-2 transition-all duration-150 ${
                active === section.id
                  ? 'border-ocean-cyan text-ocean-cyan font-medium'
                  : 'border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-600'
              }`}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
