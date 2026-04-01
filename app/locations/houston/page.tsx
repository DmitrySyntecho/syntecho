import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/locations/houston',
  },
  title: 'Software Development Company in Houston | Syntecho',
  description: 'Syntecho is a software development company serving Houston and Texas with custom software solutions.',
}

export default function HoustonPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">Software Development in Houston</h1>
        <p className="mt-4 text-lg text-slate-600">Syntecho serves businesses throughout Houston with expert software development and enterprise solutions.</p>
      </div>
    </main>
  )
}
