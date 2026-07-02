import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/software-product-development',
  },
  title: 'Software Product Development Company | Syntecho',
  description: 'Syntecho is a trusted software product development company offering end-to-end product engineering, from ideation to launch and beyond.',
  keywords: 'software product development company',
  openGraph: {
    title: 'Software Product Development Company | Syntecho',
    description: 'Syntecho is a trusted software product development company offering end-to-end product engineering, from ideation to launch and beyond.',
    type: 'website',
    url: 'https://www.syntecho.com/software-product-development',
  },
}

export default function SoftwareProductDevelopmentPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Software Product Development Company for End-to-End Engineering</h1>
          <p className="text-xl text-foreground/70 mb-12">Syntecho is a trusted software product development company offering end-to-end product engineering, from ideation to launch and beyond.</p>

          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">What We Offer</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Syntecho provides expert software product development services to businesses of all sizes. Our experienced team works closely with your organization to understand your goals and deliver solutions that drive measurable results.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Experienced Team:</strong> Senior engineers and consultants with deep domain expertise.</li>
                <li><strong>Proven Process:</strong> Structured delivery with clear milestones and regular communication.</li>
                <li><strong>Full Ownership:</strong> You own all code and intellectual property.</li>
                <li><strong>Scalable Solutions:</strong> Built to grow with your business.</li>
                <li><strong>Ongoing Support:</strong> We remain your partner long after launch.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Related Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/custom-software-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Enterprise software built for your business</p>
                </Link>
                <Link href="/it-consulting" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic technology guidance</p>
                </Link>
                <Link href="/ai-software-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">Intelligent automation solutions</p>
                </Link>
                <Link href="/web-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Scalable web platforms</p>
                </Link>
              </div>
            </section>
          </div>

          <div className="flex gap-4 mt-12">
            <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/work" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
