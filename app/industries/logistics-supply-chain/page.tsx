import Link from 'next/link'
import type { Metadata } from 'next'
import { TrendingUp, Zap, BarChart3, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/logistics-supply-chain',
  },
  title: 'Logistics & Supply Chain Software Development | Custom Solutions | Syntecho',
  description: 'Custom software development for logistics and supply chain companies. Route optimization, fleet management, shipment tracking, and operational automation.',
  keywords: 'logistics software, supply chain software, fleet management software, shipment tracking, route optimization, logistics automation',
}

export default function LogisticsSupplyChainPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-20 md:py-32 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
              <div className="h-1.5 w-1.5 bg-green-500 rounded-full" />
              <span className="text-xs font-medium uppercase tracking-wider text-primary">Industry Solution</span>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground mb-6">
              Logistics & Supply Chain Software Development
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-lg text-foreground/70 max-w-2xl mb-8">
              Custom software built for logistics and supply chain operations. Route optimization, fleet management, shipment tracking, and real-time visibility across your network.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <Link href="/qualify" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
              Discuss Your Solution <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 px-6 bg-card/30">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12">Core Features for Logistics Software</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: TrendingUp, title: 'Route Optimization', desc: 'Automated route planning, real-time updates, and driver optimization.' },
              { icon: Zap, title: 'Fleet Management', desc: 'Vehicle tracking, maintenance scheduling, and performance analytics.' },
              { icon: BarChart3, title: 'Shipment Tracking', desc: 'Real-time visibility into shipments from dispatch to delivery.' },
              { icon: TrendingUp, title: 'Inventory Integration', desc: 'Sync warehouse inventory with logistics and billing systems.' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="p-6 rounded-lg border border-border/50">
                  <item.icon size={32} className="text-primary mb-3" />
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/70">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 text-center">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to optimize your supply chain?</h2>
            <p className="text-foreground/70 mb-8">Let's build a custom solution that fits your logistics operations.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
              Start a Conversation <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
