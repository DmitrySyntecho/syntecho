import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/about/orlando',
  },
  title: 'Software Development Company in Orlando | Syntecho',
  description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integra Serving Orlando, Florida.',
  keywords: 'software development company in orlando, software development company in orlando orlando, software development orlando',
  openGraph: {
    title: 'Software Development Company in Orlando | Syntecho',
    description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integra Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/about/orlando',
  },
}

export default function AboutOrlandoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">About Syntecho: Engineering Business Growth in Orlando</h1>
          <p className="text-xl text-foreground/70 mb-12">Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integra Serving Orlando, Florida.</p>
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
