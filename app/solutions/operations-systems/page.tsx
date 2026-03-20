import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Cog, Clock, TrendingUp, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Operations Systems | Order Management & Workflow Automation | Syntecho',
  description: 'Custom operations systems for order fulfillment, scheduling, logistics, and workflow automation. Reduce manual work and improve execution speed.',
  keywords: 'operations systems, workflow automation, order management, scheduling systems, logistics automation',
  openGraph: {
    title: 'Operations Systems | Syntecho',
    description: 'Custom operations systems engineered for execution excellence.',
    type: 'website',
    url: 'https://syntecho.com/solutions/operations-systems',
  },
}

export default function OperationsSystemsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-semibold text-primary mb-6">
              <Cog size={16} />
              Operations Systems
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Execute Operations Flawlessly
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl mx-auto">
              Custom operations systems that automate fulfillment, scheduling, and logistics. Reduce manual work, improve accuracy, and accelerate delivery.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">Operations System Components</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Order Management',
                description: 'Automated order routing, fulfillment tracking, and inventory management across multiple channels.',
              },
              {
                title: 'Scheduling & Dispatch',
                description: 'Intelligent scheduling that optimizes routes, reduces idle time, and improves on-time delivery.',
              },
              {
                title: 'Quality Automation',
                description: 'Automated quality checks, compliance tracking, and inspection workflows that maintain standards.',
              },
              {
                title: 'Team Coordination',
                description: 'Real-time visibility tools that keep teams aligned, reduce bottlenecks, and improve execution speed.',
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="p-6 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <CheckCircle2 className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Approach</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Map', desc: 'Document current processes and workflows' },
              { step: '2', title: 'Optimize', desc: 'Identify automation opportunities' },
              { step: '3', title: 'Build', desc: 'Build custom automation systems' },
              { step: '4', title: 'Scale', desc: 'Continuously improve efficiency' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="relative">
                  <div className="text-5xl font-bold text-primary/20 mb-2">{item.step}</div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/60">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready to Automate Your Operations?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance">Start with a free assessment of your operational workflows.</p>
            <Link href="/assessment" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all">
              Start Assessment <ArrowRight size={20} className="ml-2" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
