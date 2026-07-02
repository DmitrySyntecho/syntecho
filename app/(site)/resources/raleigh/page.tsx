import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/raleigh',
  },
  title: 'Software Development Blog in Raleigh | Syntecho',
  description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Synt Serving Raleigh, North Carolina.',
  keywords: 'software development blog in raleigh, software development blog in raleigh raleigh, software development raleigh',
  openGraph: {
    title: 'Software Development Blog in Raleigh | Syntecho',
    description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Synt Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/resources/raleigh',
  },
}

export default function ResourcesRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Software Development Insights & Resources in Raleigh</h1>
          <p className="text-xl text-foreground/70 mb-12">Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Synt Serving Raleigh, North Carolina.</p>
          <div className="flex gap-4">
            <Link href="/resources" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              View Resources <ArrowRight size={18} />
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
