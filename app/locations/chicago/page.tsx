import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/locations/chicago',
  },
  title: 'Software Development Company in Chicago | Syntecho',
  description: 'Syntecho is a software development company serving Chicago and the Midwest with custom software solutions.',
}

export default function ChicagoPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">Software Development in Chicago</h1>
        <p className="mt-4 text-lg text-slate-600">Syntecho serves businesses throughout the Chicago region with expert software development services.</p>
      </div>
    </main>
  )
}
