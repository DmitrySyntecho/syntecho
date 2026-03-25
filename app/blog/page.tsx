import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog | Syntecho',
  description: 'Read articles and insights about software development, AI, and business transformation.',
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">Blog</h1>
        <p className="mt-4 text-lg text-slate-600">Coming soon - Articles and insights about software development and AI.</p>
      </div>
    </main>
  )
}
