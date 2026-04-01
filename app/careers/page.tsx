import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/careers',
  },
  title: 'Careers at Syntecho | Software Development Jobs',
  description: 'Join the Syntecho team. We are hiring talented software developers, designers, and project managers. View open positions today.',
}

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">Careers at Syntecho</h1>
        <p className="mt-4 text-lg text-slate-600">Join our team of software engineers, designers, and product leaders.</p>
      </div>
    </main>
  )
}

