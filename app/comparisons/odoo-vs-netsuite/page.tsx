import type { Metadata } from 'next'
import Link from 'next/link'
import { BarChart3, CheckCircle2, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/comparisons/odoo-vs-netsuite',
  },
  title: 'Odoo vs NetSuite Comparison | Syntecho',
  description: 'Compare Odoo vs NetSuite on features, pricing, ease of use, customization, and best use cases to choose the right ERP for your business.',
  keywords: 'odoo vs netsuite, odoo netsuite comparison, erp comparison, odoo vs netsuite features',
}

export default function OdooVsNetSuite() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Odoo vs NetSuite',
          description: 'Compare Odoo vs NetSuite features, pricing, and best use cases.',
        })}
      </script>
      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="mx-auto max-w-5xl px-6">
            <FadeIn>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                <div className="h-1.5 w-1.5 bg-green-500 rounded-full" />
                <span className="text-xs font-medium uppercase tracking-wider text-primary">Comparisons</span>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground mb-6">
                Odoo vs NetSuite
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-lg text-foreground/70 max-w-2xl mb-8">
                Compare Odoo vs NetSuite features, pricing, and best use cases.
              </p>
            </FadeIn>
            <FadeIn delay={300}>
              <Link href="/services/erp-consulting-services" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
                Get ERP Consulting <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  )
}
