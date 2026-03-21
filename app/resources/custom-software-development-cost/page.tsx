import Link from 'next/link'
import type { Metadata } from 'next'
import { DollarSign, TrendingUp, Clock, CheckCircle2, AlertCircle, BarChart3, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { EstimatorTeaser } from '@/components/estimator/estimator-teaser'

export const metadata: Metadata = {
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
              How Much Does Custom Software Cost?
            </h1>
            <p className="mt-6 text-lg text-foreground/70 max-w-2xl leading-relaxed">
              Custom software development costs vary significantly based on project scope, complexity, timeline, and team experience. Whether you're building a <Link href="/solutions/sales-automation-system" className="text-primary hover:underline">sales automation system</Link>, an <Link href="/solutions/operations-management-system" className="text-primary hover:underline">operations management platform</Link>, or a <Link href="/services/custom-software-development-services" className="text-primary hover:underline">fully custom application</Link>, learn what to expect and how to get accurate estimates.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Cost Breakdown by Project Type</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Small Projects', range: '$25K - $75K', timeline: '1-3 months' },
                { title: 'Medium Projects', range: '$75K - $200K', timeline: '3-8 months' },
                { title: 'Large Projects', range: '$200K - $500K+', timeline: '8-18+ months' },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-colors">
                  <DollarSign size={32} className="text-primary mb-3" />
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-lg font-semibold text-primary mb-2">{item.range}</p>
                  <p className="text-sm text-foreground/70">{item.timeline}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Key Cost Factors</h2>
            <div className="space-y-4">
              {[
                { icon: Clock, title: 'Timeline & Urgency', desc: 'Faster timelines cost more due to resource allocation and expedited development' },
                { icon: BarChart3, title: 'Complexity & Features', desc: <>More complex features, <Link href="/services/api-integration-services" className="text-primary hover:underline">third-party integrations</Link>, and scalability requirements increase costs</> },
                { icon: CheckCircle2, title: 'Team Experience', desc: 'Senior developers and specialized expertise command higher rates but deliver better results' },
                { icon: TrendingUp, title: 'Maintenance & Support', desc: 'Budget for ongoing support, updates, and infrastructure maintenance post-launch' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-lg bg-card/50 border border-border/30">
                  <item.icon size={24} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground">{item.title}</h3>
                    <p className="text-sm text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-card/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <EstimatorTeaser 
              variant="default"
              headline="Get Your Custom Software Cost Estimate"
              description="Answer a few questions about your project requirements to get an accurate pricing estimate."
              ctaText="Start Cost Calculator"
            />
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
