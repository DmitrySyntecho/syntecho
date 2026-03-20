'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { TrendingUp, BarChart3, PieChart, Zap, CheckCircle2, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBgDark } from '@/components/decorative-bg-dark'

const visibilityBenefits = [
  {
    icon: TrendingUp,
    title: 'Live performance tracking',
    description: 'Real-time dashboards showing metrics that matter to your business.',
  },
  {
    icon: BarChart3,
    title: 'Automated reporting',
    description: 'Reports generated automatically, eliminating manual data compilation.',
  },
  {
    icon: PieChart,
    title: 'Unified data across systems',
    description: 'Single source of truth for all your operational and financial data.',
  },
  {
    icon: Zap,
    title: 'Faster, better decisions',
    description: 'Act on accurate, timely insights instead of guesses and stale reports.',
  },
]

function DashboardCard({ title, value, change, icon: Icon, color }: any) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let start = 0
    const target = parseInt(value)
    const increment = target / 20
    const interval = setInterval(() => {
      start += increment
      if (start >= target) {
        setDisplayValue(target)
        clearInterval(interval)
      } else {
        setDisplayValue(Math.floor(start))
      }
    }, 30)
    return () => clearInterval(interval)
  }, [value])

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card/60 to-card/30 p-6 backdrop-blur-sm">
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl" />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <span className="text-xs font-semibold text-green-400">+{change}%</span>
        </div>
        <p className="text-foreground/60 text-sm mb-2">{title}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-foreground">{displayValue.toLocaleString()}</span>
          <span className="text-foreground/50">units</span>
        </div>
      </div>
    </div>
  )
}

export function DataToDecisionsSection() {
  return (
    <>
      <section className="relative py-24">
        <DecorativeBgDark variant="metrics" opacity={0.12} />
        <div className="relative mx-auto max-w-7xl px-6">
          {/* Header */}
          <FadeIn className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Real-Time Intelligence</span>
            <h2 className="mt-4 text-4xl font-bold text-foreground md:text-5xl text-balance mb-6">
              From Data to Decisions
            </h2>
            <p className="mx-auto max-w-2xl text-foreground/70 text-lg">
              When your systems are connected, you don't guess. You operate with clarity.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Benefits */}
            <FadeIn delay={100}>
              <h3 className="text-2xl font-bold text-foreground mb-6">Real-Time Visibility Across Your Business</h3>
              <div className="space-y-4">
                {visibilityBenefits.map((benefit, index) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary/30">
                        <benefit.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{benefit.title}</h4>
                      <p className="text-sm text-foreground/60 mt-1">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-foreground/70 italic">
                "When your systems work together, your business moves faster."
              </p>
            </FadeIn>

            {/* Right side - Dashboard Cards */}
            <FadeIn delay={200}>
              <div className="grid grid-cols-2 gap-4">
                <DashboardCard
                  title="Revenue Dashboard"
                  value="2847000"
                  change="24"
                  icon={TrendingUp}
                  color="bg-blue-600/20"
                />
                <DashboardCard
                  title="Sales Pipeline"
                  value="1562000"
                  change="18"
                  icon={BarChart3}
                  color="bg-purple-600/20"
                />
                <DashboardCard
                  title="Operations Metrics"
                  value="947"
                  change="12"
                  icon={PieChart}
                  color="bg-green-600/20"
                />
                <DashboardCard
                  title="AI Insights"
                  value="156"
                  change="34"
                  icon={Zap}
                  color="bg-amber-600/20"
                />
              </div>
              <p className="text-xs text-foreground/50 text-center mt-6">Connected systems • Real-time sync • Live analytics</p>
            </FadeIn>
          </div>

          {/* Bottom CTA */}
          <FadeIn delay={300} className="mt-16 text-center">
            <Link
              href="/services/custom-software-development-services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              See How We Build Systems <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
