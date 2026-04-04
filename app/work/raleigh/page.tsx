import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/work/raleigh',
  },
  title: 'Custom Software Case Studies in Raleigh | Syntecho',
  description: 'Explore Syntecho's portfolio of custom software development, ERP integrations, and IT consulting case studies. Serving Raleigh, North Carolina.',
  keywords: 'custom software case studies in raleigh, custom software case studies in raleigh raleigh, software development raleigh',
  openGraph: {
    title: 'Custom Software Case Studies in Raleigh | Syntecho',
    description: 'Explore Syntecho's portfolio of custom software development, ERP integrations, and IT consulting case studies. Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/work/raleigh',
  },
}

export default function WorkRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Our Work: Proven Software Solutions in Raleigh</h1>
          <p className="text-xl text-foreground/70 mb-12">Explore Syntecho's portfolio of custom software development, ERP integrations, and IT consulting case studies. Serving Raleigh, North Carolina.</p>
          <div className="flex gap-4">
            <Link href="/work" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              View Work <ArrowRight size={18} />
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
