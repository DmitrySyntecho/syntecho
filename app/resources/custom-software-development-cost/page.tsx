import Link from 'next/link'
import type { Metadata } from 'next'
import { DollarSign, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/custom-software-development-cost',
  },
  title: 'How Much Does Custom Software Development Cost? | Syntecho',
  description: 'Custom software development costs range from $25K to $500K+ depending on scope, complexity, timeline, and team location. Use our calculator to get a personalized estimate for your project.',
  keywords: 'custom software development cost, software development costs, software development pricing, how much does custom software cost',
  openGraph: {
    title: 'Custom Software Development Cost Calculator | Syntecho',
    description: 'Get an accurate cost estimate for your custom software project in minutes.',
    type: 'website',
  },
}

export default function SoftwareCost() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">
              How Much Does Custom Software Development Cost?
            </h1>
            <p className="mt-6 text-lg text-foreground/70 max-w-2xl leading-relaxed">
              Custom software can cost anywhere from $15,000 to $150,000+, depending on complexity, integrations, and business requirements.
            </p>
            <p className="mt-4 text-lg text-foreground/70 max-w-2xl leading-relaxed">
              This guide breaks down real costs, examples, and what actually affects pricing.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Real Project Cost Examples</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'CRM + automation system', range: '$40K – $80K' },
                { title: 'ERP system for operations', range: '$80K – $150K' },
                { title: 'Client portal + integrations', range: '$30K – $70K' },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-colors">
                  <DollarSign size={32} className="text-primary mb-3" />
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-lg font-semibold text-primary">{item.range}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">What Affects Cost</h2>
            <ul className="space-y-3">
              {[
                'number of integrations',
                'automation complexity',
                'UI/UX requirements',
                'system architecture',
                'data processing needs',
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-foreground/70">
                  <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-destructive/5 border-y border-destructive/20">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">When You Should NOT Build Custom Software</h2>
            <div className="space-y-4 mb-8">
              {[
                'if SaaS already solves your problem',
                'if your processes are not defined',
                "if you don't have operational complexity",
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <AlertCircle size={20} className="text-destructive flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-lg font-semibold text-foreground italic border-l-4 border-destructive pl-4">
              Custom software is not for early-stage simplicity.
            </p>
          </FadeIn>
        </div>
      </section>
      <section className="py-16 bg-card/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Estimate Your Project</h2>
            <div className="space-y-6">
              <p className="text-lg text-foreground/70">Use our calculator to get a personalized estimate:</p>
              <div className="flex flex-col gap-4">
                <Link href="/tools/software-cost-calculator" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors w-fit">
                  Open Software Cost Calculator
                  <ArrowRight size={20} />
                </Link>
                <p className="text-foreground/70">Or schedule a free assessment to discuss your needs:</p>
                <Link href="/tools/ai-readiness-assessment" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors w-fit">
                  Start Free Assessment
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 border-t border-border/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Explore Our Services & Solutions</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/custom-software-development-services" className="text-primary hover:underline">Custom Software Development</Link></h3>
                <p className="text-sm text-foreground/70">Strategic software systems engineered around your business model and growth trajectory.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/sales-automation-system" className="text-primary hover:underline">Sales Automation System</Link></h3>
                <p className="text-sm text-foreground/70">Custom revenue operations platform for pipeline management and deal acceleration.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/ai-automation-services" className="text-primary hover:underline">AI Automation Services</Link></h3>
                <p className="text-sm text-foreground/70">Automate workflows, reduce manual work, and improve consistency across operations.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/operations-management-system" className="text-primary hover:underline">Operations Management System</Link></h3>
                <p className="text-sm text-foreground/70">Custom operations platform for order fulfillment, scheduling, and workflow automation.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/comparisons/custom-software-vs-saas" className="text-primary hover:underline">Custom Software vs. SaaS</Link></h3>
                <p className="text-sm text-foreground/70">Not sure if custom is right for you? See how it compares to off-the-shelf software.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/tools/software-cost-calculator" className="text-primary hover:underline">Software Cost Calculator</Link></h3>
                <p className="text-sm text-foreground/70">Get an instant personalized estimate based on your project scope and requirements.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 border-t border-border/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Start Your Project?</h2>
            <p className="text-foreground/70 mb-8">Let's discuss your software needs and create a customized proposal.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium hover:bg-primary/90 transition-colors">
              Schedule Project Discussion <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
