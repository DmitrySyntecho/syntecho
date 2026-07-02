import Link from 'next/link'
import type { Metadata } from 'next'
import { Shield, TrendingUp, Zap, BarChart3, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/insurance',
  },
  title: 'Insurance Software Development | Custom Insurance Solutions | Syntecho',
  description: 'Custom software for insurance companies. Policy management, claims processing, customer portals, underwriting workflows, and reporting systems.',
  keywords: 'insurance software, claims management, policy management, underwriting software, insurance portal, insurance automation',
}

export default function InsurancePage() {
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
              Insurance Software Development
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-lg text-foreground/70 max-w-2xl mb-8">
              Custom insurance software for policy management, claims processing, customer portals, underwriting, and compliance. Built for your specific workflows.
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
            <h2 className="text-3xl font-bold text-foreground mb-12">Core Features for Insurance Software</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Shield, title: 'Policy Management', desc: 'Policy issuance, renewal tracking, and coverage management.' },
              { icon: TrendingUp, title: 'Claims Processing', desc: 'Automated claims intake, validation, routing, and settlement.' },
              { icon: Zap, title: 'Underwriting Workflows', desc: 'Risk assessment, quote generation, and approval workflows.' },
              { icon: BarChart3, title: 'Customer Portal', desc: 'Policy access, claims filing, document management, and communication.' },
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
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to modernize your insurance operations?</h2>
            <p className="text-foreground/70 mb-8">Let's build a custom solution for your specific insurance needs.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
              Start a Conversation <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
