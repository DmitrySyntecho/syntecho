import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/locations/dallas',
  },
  title: 'Software Development Company in Dallas | Syntecho',
  description: 'Syntecho is a software development company serving Dallas and Texas with custom software solutions.',
}

export default function DallasPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">Software Development in Dallas</h1>
        <p className="mt-4 text-lg text-slate-600">Syntecho serves businesses throughout Dallas and the surrounding region with expert software development services.</p>
      </div>
    </main>
  )
}
