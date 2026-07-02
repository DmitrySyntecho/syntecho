import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/about/west-palm-beach',
  },
  title: 'Software Development Company in West Palm Beach | Syntecho',
  description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and Serving West Palm Beach, Florida.',
  keywords: 'software development company in west palm beach, software development company in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    title: 'Software Development Company in West Palm Beach | Syntecho',
    description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/about/west-palm-beach',
  },
}

export default function AboutWestPalmBeachPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">About Syntecho: Engineering Business Growth in West Palm Beach</h1>
          <p className="text-xl text-foreground/70 mb-12">Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and Serving West Palm Beach, Florida.</p>
          <div className="flex gap-4">
            <Link href="/about" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              View About <ArrowRight size={18} />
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
