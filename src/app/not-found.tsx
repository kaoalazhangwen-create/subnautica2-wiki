import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-6xl mb-6">🌊</p>
      <h1 className="text-4xl font-bold text-slate-100 mb-3">404</h1>
      <p className="text-lg text-slate-400 mb-2">This page sank to the bottom</p>
      <p className="text-sm text-slate-600 mb-8">The page you&apos;re looking for doesn&apos;t exist or may have been moved.</p>
      <div className="flex gap-3">
        <Link href="/" className="btn-primary">Back to Home</Link>
        <Link href="/guides" className="btn-secondary">Browse Guides</Link>
      </div>
    </div>
  )
}
