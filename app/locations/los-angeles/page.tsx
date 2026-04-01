import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/locations/los-angeles',
  },
  title: 'Software Development Company in Los Angeles | Syntecho',
  description: 'Syntecho is a software development company serving Los Angeles and Southern California with custom software solutions.',
}

export default function LosAngelesPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">Software Development in Los Angeles</h1>
        <p className="mt-4 text-lg text-slate-600">Syntecho serves businesses throughout Los Angeles and Southern California with expert software development services.</p>
      </div>
    </main>
  )
}
