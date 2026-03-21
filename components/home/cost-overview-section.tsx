'use client'

import Link from 'next/link'
import { ArrowRight, DollarSign, Layers, Users, Cog } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'

const pricingTiers = [
  {
    label: 'Small Systems',
    range: '$15,000 – $40,000',
    description: 'Single-purpose tools, basic integrations, small teams',
  },
  {
    label: 'Mid-size Systems',
    range: '$40,000 – $120,000',
    description: 'Multi-department workflows, custom dashboards, automation',
  },
  {
    label: 'Complex Systems',
    range: '$120,000+',
    description: 'Enterprise platforms, advanced AI, multi-system integration',
  },
]

const costFactors = [
  { icon: Cog, label: 'Integrations' },
  { icon: Layers, label: 'Automation complexity' },
  { icon: Users, label: 'Number of users' },
  { icon: DollarSign, label: 'System architecture' },
]

export function CostOverviewSection() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-background via-primary/[0.02] to-background">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl text-center">
            How Much Does Custom Software Cost?
          </h2>
        </FadeIn>

        {/* Pricing Tiers */}
        <FadeIn delay={100}>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingTiers.map((tier, index) => (
              <div
                key={tier.label}
                className={`relative p-6 rounded-xl border transition-all ${
                  index === 1
                    ? 'border-primary/30 bg-primary/5 shadow-lg shadow-primary/5'
                    : 'border-border/50 bg-card/30'
                }`}
              >
                <p className="text-sm font-medium text-foreground/60 uppercase tracking-wide">
                  {tier.label}
                </p>
                <p className="mt-2 text-2xl font-bold text-foreground">
                  {tier.range}
                </p>
                <p className="mt-2 text-sm text-foreground/60">
                  {tier.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Cost Factors */}
        <FadeIn delay={200}>
          <div className="mt-12 text-center">
            <p className="text-foreground/70 mb-4">Cost depends on:</p>
            <div className="flex flex-wrap justify-center gap-4">
              {costFactors.map((factor) => (
                <div
                  key={factor.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30 text-sm text-foreground/70"
                >
                  <factor.icon className="h-4 w-4 text-primary" />
                  {factor.label}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* CTA Link */}
        <FadeIn delay={300}>
          <div className="mt-10 text-center">
            <Link
              href="/resources/custom-software-development-cost"
              className="group inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              Read the full cost breakdown
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
