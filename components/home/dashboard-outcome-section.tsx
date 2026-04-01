'use client'

import Link from 'next/link'
import { ArrowRight, TrendingUp, BarChart3, Activity, Zap, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { useState } from 'react'

const dashboardCards = [
  {
    id: 'revenue',
    title: 'Revenue Overview',
    icon: TrendingUp,
    value: '$847K',
    change: '+24%',
    description: 'See revenue performance without waiting for manual reporting.'
  },
  {
    id: 'pipeline',
    title: 'Sales Pipeline',
    icon: BarChart3,
    value: '$2.4M',
    change: '+18%',
    description: 'Track leads, opportunities, and deal flow across systems.'
  },
  {
    id: 'operations',
    title: 'Operations Metrics',
    icon: Activity,
    value: '94%',
    change: '+12%',
    description: 'Monitor workflows, delivery, bottlenecks, and execution.'
  },
  {
    id: 'ai',
    title: 'AI Insights',
    icon: Zap,
    value: '156',
    change: '+34%',
    description: 'Get summaries, patterns, and decision-support insights.'
  },
]

export function DashboardOutcomeSection() {
  const [selectedCard, setSelectedCard] = useState('revenue')
  const selected = dashboardCards.find(c => c.id === selectedCard)

  return (
    <section className="relative py-24 bg-gradient-to-b from-background to-background/95">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            From Connected Systems to Better Decisions
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            When your systems work together, owners and operators get real-time visibility into the numbers, workflows, and bottlenecks that matter most.
          </p>
        </FadeIn>

        {/* Dashboard Grid */}
        <FadeIn delay={100} className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {dashboardCards.map((card) => {
              const Icon = card.icon
              const isSelected = selectedCard === card.id
              return (
                <button
                  key={card.id}
                  onClick={() => setSelectedCard(card.id)}
                  className={`p-6 rounded-lg border-2 transition-all text-left ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border/30 bg-card/40 hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary/20' : 'bg-foreground/10'}`}>
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-foreground/60'}`} />
                    </div>
                    <span className={`text-xs font-bold ${isSelected ? 'text-green-400' : 'text-foreground/40'}`}>
                      {card.change}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/70 mb-1">{card.title}</p>
                  <p className={`text-2xl font-bold ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                    {card.value}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Selected Card Detail */}
          {selected && (
            <div className="p-8 rounded-lg border border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-primary/20">
                  <selected.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{selected.title}</h3>
                  <p className="text-foreground/70 mt-2">{selected.description}</p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-foreground/80">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>Unified reporting across systems</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/80">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>Faster, better decision-making</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/80">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>Live metrics for owners and operators</span>
                </div>
              </div>
            </div>
          )}
        </FadeIn>

        {/* Benefits Section */}
        <FadeIn delay={200} className="mb-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border/30 bg-card/40">
              <h3 className="font-bold text-foreground mb-2">Unified Reporting</h3>
              <p className="text-sm text-foreground/60">Instead of chasing data across multiple tools, your team gets one clear view of performance.</p>
            </div>
            <div className="p-6 rounded-lg border border-border/30 bg-card/40">
              <h3 className="font-bold text-foreground mb-2">Real-Time Metrics</h3>
              <p className="text-sm text-foreground/60">Live dashboards show operational health, workflow status, and performance as it happens.</p>
            </div>
            <div className="p-6 rounded-lg border border-border/30 bg-card/40">
              <h3 className="font-bold text-foreground mb-2">Less Manual Work</h3>
              <p className="text-sm text-foreground/60">Eliminate manual reporting and spreadsheet management with automated insights.</p>
            </div>
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={300} className="text-center">
          <Link
            href="/services/custom-software-development-services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            See How We Build Systems <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
