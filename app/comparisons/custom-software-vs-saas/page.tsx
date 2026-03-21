import Link from 'next/link'
import type { Metadata } from 'next'
import { Code2, Zap, TrendingUp, CheckCircle2, AlertCircle, BarChart3, ArrowRight, GitBranch } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Custom Software vs SaaS | Which is Right for Your Business? | Syntecho',
  description: 'Compare custom software development vs SaaS solutions. Understand the tradeoffs in cost, flexibility, scalability, and control to make the right choice for your business needs.',
  keywords: 'custom software vs saas, custom software development, saas vs custom development, custom built software',
  openGraph: {
    title: 'Custom Software vs SaaS Comparison | Syntecho',
    description: 'Make an informed decision between custom software development and SaaS platforms.',
    type: 'website',
  },
}

export default function CustomSoftwareVsSaaS() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">
              Custom Software vs SaaS
            </h1>
            <p className="mt-6 text-lg text-foreground/70 max-w-2xl leading-relaxed">
              Choosing between custom software and SaaS platforms is one of the most important technology decisions for growing businesses. Understand the key tradeoffs to make the right choice.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Detailed Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-4 px-4 font-bold text-foreground">Aspect</th>
                    <th className="text-left py-4 px-4 font-bold text-foreground">Custom Software</th>
                    <th className="text-left py-4 px-4 font-bold text-foreground">SaaS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {[
                    { aspect: 'Initial Cost', custom: '$75K - $500K+', saas: '$100 - $10K/month' },
                    { aspect: 'Implementation Time', custom: '3 - 18+ months', saas: 'Weeks to months' },
                    { aspect: 'Customization', custom: 'Unlimited flexibility', saas: 'Limited to platform' },
                    { aspect: 'Integration', custom: 'Custom integrations', saas: 'Pre-built APIs' },
                    { aspect: 'Scalability', custom: 'Built for your scale', saas: 'Provider manages' },
                    { aspect: 'Ownership', custom: 'Full IP ownership', saas: 'Vendor dependent' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-card/50 transition-colors">
                      <td className="py-4 px-4 font-medium text-foreground">{row.aspect}</td>
                      <td className="py-4 px-4 text-foreground/70">{row.custom}</td>
                      <td className="py-4 px-4 text-foreground/70">{row.saas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">When to Choose Custom Software</h2>
            <div className="space-y-4">
              {[
                'Unique business processes that SaaS platforms don\'t support',
                'Need deep integrations with existing systems and data',
                'Scaling to millions of users or complex data volumes',
                'Industry-specific requirements or compliance needs',
                'Long-term cost savings with high transaction volume',
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{item}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-card/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">When SaaS Makes Sense</h2>
            <div className="space-y-4">
              {[
                'Standard business processes that match SaaS functionality',
                'Quick time-to-market is critical',
                'Limited IT resources or development expertise',
                'Predictable monthly costs align with budget planning',
                'Rapid scaling without infrastructure management',
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{item}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Custom Software Solutions We Build</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/custom-software-development-services" className="text-primary hover:underline">Custom Software Development</Link></h3>
                <p className="text-sm text-foreground/70">Strategic software systems engineered around your business model and growth plans.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/sales-automation-system" className="text-primary hover:underline">Sales Automation System</Link></h3>
                <p className="text-sm text-foreground/70">Custom revenue operations platform for pipeline management and deal acceleration.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/operations-management-system" className="text-primary hover:underline">Operations Management System</Link></h3>
                <p className="text-sm text-foreground/70">Operational platform for order fulfillment, scheduling, and workflow automation.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/resources/custom-software-development-cost" className="text-primary hover:underline">Custom Software Pricing</Link></h3>
                <p className="text-sm text-foreground/70">Understand the cost of custom software development and ROI potential.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
            <p className="text-foreground/70 mb-8">Our experts can help you evaluate options and design the right solution for your business.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium hover:bg-primary/90 transition-colors">
              Schedule Strategy Session <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
