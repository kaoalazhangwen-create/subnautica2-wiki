import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://subnautica2-wiki.vercel.app'),
  title: {
    default: 'Subnautica 2 Wiki — Complete Survival Guide',
    template: '%s | Subnautica 2 Wiki',
  },
  description:
    'The most comprehensive Subnautica 2 wiki. Survival tips, crafting guides, creature database, biome maps, and story walkthroughs.',
  keywords: ['Subnautica 2', 'wiki', 'guide', 'survival', 'crafting', 'creatures', 'biomes', 'walkthrough'],
  authors: [{ name: 'Subnautica 2 Wiki' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Subnautica 2 Wiki',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
