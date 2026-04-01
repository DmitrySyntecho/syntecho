import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/locations/new-york',
  },
  title: 'Software Development Company in New York | Syntecho',
  description: 'Syntecho is a software development company serving New York with custom software solutions and digital transformation.',
}

export default function NewYorkPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">Software Development in New York</h1>
        <p className="mt-4 text-lg text-slate-600">Syntecho serves businesses throughout New York with expert software development and technology consulting.</p>
      </div>
    </main>
  )
}
