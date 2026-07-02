import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/comparisons',
  },
  title: 'Product Comparisons | Syntecho',
  description: 'Compare different software solutions and platforms to understand what is best for your business.',
}

const comparisons = [
  {
    title: 'Odoo vs NetSuite',
    description: 'Compare open source Odoo ERP with NetSuite cloud ERP',
    href: '#',
  },
  {
    title: 'Custom Software vs SaaS',
    description: 'When should you build custom vs use off-the-shelf solutions',
    href: '#',
  },
  {
    title: 'AI Agents vs RPA',
    description: 'Compare AI agents with traditional robotic process automation',
    href: '#',
  },
]

export default function ComparisonsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Product Comparisons</h1>
          <p className="text-xl text-foreground/70 mb-12">
            Compare different solutions to understand which is best for your business needs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comparisons.map((comp, i) => (
              <div key={i} className="p-6 rounded-lg border border-border hover:border-primary transition-all">
                <h2 className="text-xl font-bold mb-3">{comp.title}</h2>
                <p className="text-foreground/60 mb-4">{comp.description}</p>
                <Link href={comp.href} className="inline-flex items-center gap-2 text-primary font-semibold">
                  Read Comparison <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-lg bg-primary/5 border border-primary/20 text-center">
            <h2 className="text-2xl font-bold mb-4">Not sure which is right for you?</h2>
            <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
              Our team can help you evaluate different approaches and recommend the best solution for your specific needs and constraints.
            </p>
            <Link href="/contact" className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded font-bold hover:bg-primary/90 transition-all">
              Contact Us for a Consultation
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
