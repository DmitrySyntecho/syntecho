import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/careers/tampa',
  },
  title: 'Careers at Syntecho | Join Our Tech Team in Tampa | Syntecho',
  description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Tampa, Florida.',
  keywords: 'careers at   join our tech team in tampa, careers at   join our tech team in tampa tampa, software development tampa',
  openGraph: {
    title: 'Careers at Syntecho | Join Our Tech Team in Tampa | Syntecho',
    description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/careers/tampa',
  },
}

export default function CareersTampaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Join the Syntecho Engineering Team in Tampa</h1>
          <p className="text-xl text-foreground/70 mb-12">Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Tampa, Florida.</p>
          <div className="flex gap-4">
            <Link href="/careers" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              View Careers <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
