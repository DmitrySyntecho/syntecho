import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/contact/raleigh',
  },
  title: 'Get a Free Consultation in Raleigh | Syntecho',
  description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call to Serving Raleigh, North Carolina.',
  keywords: 'get a free consultation in raleigh, get a free consultation in raleigh raleigh, software development raleigh',
  openGraph: {
    title: 'Get a Free Consultation in Raleigh | Syntecho',
    description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call to Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/contact/raleigh',
  },
}

export default function ContactRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Contact Our Software Development Experts in Raleigh</h1>
          <p className="text-xl text-foreground/70 mb-12">Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call to Serving Raleigh, North Carolina.</p>
          <div className="flex gap-4">
            <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              View Contact <ArrowRight size={18} />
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
