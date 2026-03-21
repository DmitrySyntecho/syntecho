import type { Metadata } from 'next'
import Link from 'next/link'
import { TrendingUp, BarChart3, DollarSign, Zap, Brain, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'AI Automation Cost Guide | Implementation Pricing | Syntecho',
  description: 'AI automation cost breakdown and pricing guide for businesses looking to streamline operations with practical AI-driven automation.',
  keywords: 'ai automation cost, automation cost, ai automation pricing, automation implementation cost, workflow automation pricing',
}

export default function AIAutomationCost() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'AI Automation Cost Guide',
          description: 'AI automation cost breakdown for businesses looking to streamline operations with practical AI automation.',
        })}
      </script>
      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="mx-auto max-w-5xl px-6">
            <FadeIn>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                <div className="h-1.5 w-1.5 bg-green-500 rounded-full" />
                <span className="text-xs font-medium uppercase tracking-wider text-primary">Resources</span>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground mb-6">
                AI Automation Cost Guide
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-lg text-foreground/70 max-w-2xl mb-8">
                Understanding the cost of <Link href="/services/ai-automation-services" className="text-primary hover:underline">AI automation</Link> implementation. From small process automation to enterprise-scale systems built on <Link href="/services/custom-software-development-services" className="text-primary hover:underline">custom software</Link>, here's what to expect.
              </p>
            </FadeIn>
            <FadeIn delay={300}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/tools/software-cost-calculator" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
                  Calculate Your Cost <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5">
                  Talk to Our Team
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-4xl px-6">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-8">AI Automation Cost Breakdown</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: 'Small Automations', range: '$10K - $30K', timeline: 'weeks', examples: 'Lead qualification, document processing, email automation' },
                  { title: 'Medium Systems', range: '$30K - $100K', timeline: '1-3 months', examples: 'Multi-step workflows, CRM automation, reporting automation' },
                  { title: 'Enterprise Automation', range: '$100K - $300K+', timeline: '2-6 months', examples: 'Complex multi-system automation, AI-driven operations, enterprise workflows' },
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-colors">
                    <Zap size={32} className="text-primary mb-3" />
                    <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-lg font-semibold text-primary mb-2">{item.range}</p>
                    <p className="text-sm text-foreground/70 mb-3">{item.timeline}</p>
                    <p className="text-xs text-foreground/60">{item.examples}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="mx-auto max-w-4xl px-6">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-8">What Affects AI Automation Cost?</h2>
              <div className="space-y-4">
                {[
                  { icon: Brain, title: 'Automation Complexity', desc: 'Simple rules-based automation costs less than sophisticated AI-driven workflows with training and refinement.' },
                  { icon: TrendingUp, title: 'System Integration', desc: <><Link href="/services/api-integration-services" className="text-primary hover:underline">Connecting to ERP, CRM, portals</Link>, and existing systems adds integration complexity and cost.</> },
                  { icon: BarChart3, title: 'AI Model Training', desc: 'Custom AI models for classification, scoring, or routing require data, training, and refinement.' },
                  { icon: DollarSign, title: 'Team & Support', desc: 'Ongoing monitoring, optimization, and support add to total cost of ownership.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-background border border-border/30">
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

        <section className="py-16">
          <div className="mx-auto max-w-4xl px-6">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-8">Related Services, Solutions & Tools</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/services/ai-automation-services" className="text-primary hover:underline">AI Automation Services</Link></h3>
                  <p className="text-sm text-foreground/70">Design and implement practical AI automation systems that reduce manual work and improve operations.</p>
                </div>
                <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/services/api-integration-services" className="text-primary hover:underline">API Integration Services</Link></h3>
                  <p className="text-sm text-foreground/70">Connect your systems so automation can flow data between platforms seamlessly.</p>
                </div>
                <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/services/custom-software-development-services" className="text-primary hover:underline">Custom Software Development</Link></h3>
                  <p className="text-sm text-foreground/70">Build complete platforms that integrate AI automation as a core capability.</p>
                </div>
                <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/sales-automation-system" className="text-primary hover:underline">Sales Automation System</Link></h3>
                  <p className="text-sm text-foreground/70">AI-powered sales pipeline management, lead qualification, and deal acceleration.</p>
                </div>
                <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/operations-management-system" className="text-primary hover:underline">Operations Management System</Link></h3>
                  <p className="text-sm text-foreground/70">Automate order fulfillment, scheduling, and operational workflows end-to-end.</p>
                </div>
                <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/comparisons/custom-software-vs-saas" className="text-primary hover:underline">Custom Software vs. SaaS</Link></h3>
                  <p className="text-sm text-foreground/70">Compare building custom automation to using off-the-shelf SaaS tools.</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="py-16 text-center border-t border-border/30">
          <div className="mx-auto max-w-4xl px-6">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Discuss Your Automation Project?</h2>
              <p className="text-foreground/70 mb-8">Let's talk about your specific automation needs and create a customized proposal.</p>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium hover:bg-primary/90 transition-colors">
                Schedule Discovery Call <ArrowRight size={16} />
              </Link>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  )
}
