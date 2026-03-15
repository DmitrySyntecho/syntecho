'use client'

import { useSearchParams } from 'next/navigation'
import { ArrowRight, Calendar, CheckCircle, Lock, Clock, DollarSign, TrendingUp, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { formatCurrency } from '@/lib/lead-scoring'

const complexityLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  enterprise: 'Enterprise',
}

const complexityDescriptions = {
  low: 'Straightforward project with minimal custom features',
  medium: 'Moderate complexity with standard integrations',
  high: 'Complex project with multiple systems and customizations',
  enterprise: 'Highly complex, enterprise-grade solution',
}

const costFactors = [
  {
    label: 'Project Type & Scope',
    description: 'The complexity of your application requirements and features needed',
  },
  {
    label: 'Team Size & Timeline',
    description: 'How many users and how quickly you need the solution',
  },
  {
    label: 'Integrations Required',
    description: 'Connections to existing systems like CRM, ERP, billing, etc.',
  },
  {
    label: 'Budget & Goals',
    description: 'Your investment level and business outcomes you want to achieve',
  },
]

export default function EstimatorResults() {
  const searchParams = useSearchParams()
  
  // Estimator data
  const score = searchParams.get('score')
  const complexity = (searchParams.get('complexity') || 'medium') as keyof typeof complexityLabels
  const rangeMin = searchParams.get('rangeMin')
  const rangeMax = searchParams.get('rangeMax')
  const timeline = searchParams.get('timeline')
  const email = searchParams.get('email') || ''

  const hasEstimatorData = score && rangeMin && rangeMax && complexity

  if (!hasEstimatorData) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Estimate Not Available</h1>
          <p className="text-foreground/60 mb-8">Please complete the cost estimator to see your project estimate.</p>
          <Link href="/estimator" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90">
            Start Estimator <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Success Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl animate-pulse" />
            <div className="relative p-5 rounded-full bg-primary/5 border border-primary/20 backdrop-blur-sm">
              <CheckCircle size={48} className="text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Your Project Estimate
          </h1>
          <p className="text-lg text-foreground/70 text-balance">
            Based on your responses, here's what we estimate for your project
          </p>
        </div>

        {/* Main Estimate Card */}
        <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-primary/20 rounded-2xl p-8 md:p-10 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-primary/20">
            {/* Budget */}
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign size={24} className="text-primary" />
                <span className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Estimated Investment</span>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                {formatCurrency(Number(rangeMin))} – {formatCurrency(Number(rangeMax))}
              </div>
              <p className="text-sm text-foreground/60">Development costs for your specific project scope</p>
            </div>

            {/* Complexity */}
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 size={24} className="text-primary" />
                <span className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Project Complexity</span>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                {complexityLabels[complexity]}
              </div>
              <p className="text-sm text-foreground/60">{complexityDescriptions[complexity]}</p>
            </div>
          </div>

          {/* Timeline */}
          {timeline && (
            <div className="flex items-center gap-3">
              <Clock size={20} className="text-primary/70 flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Typical Timeline</p>
                <p className="text-lg font-semibold text-foreground">{timeline} weeks</p>
              </div>
            </div>
          )}
        </div>

        {/* What Affects Your Cost */}
        <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 md:p-10 mb-12">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <TrendingUp size={24} className="text-primary" />
            What Affects Your Project Cost
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {costFactors.map((factor, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/15 border border-primary/30">
                    <span className="text-xs font-bold text-primary">{index + 1}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{factor.label}</h3>
                  <p className="text-sm text-foreground/70">{factor.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mb-12">
          <p className="text-sm text-foreground/70 text-center">
            This is a preliminary estimate based on your responses. Your actual project investment will be refined during a strategy call where we discuss specific requirements, integrations, timeline preferences, and business goals in detail.
          </p>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/5 to-transparent border border-primary/20 rounded-2xl p-8 md:p-10 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Ready to Move Forward?</h2>
            <p className="text-foreground/70 text-lg">
              Schedule a free software architecture call with our team to discuss your project in detail.
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <a
              href="https://calendar.iclosed.com/syntecho"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200 active:scale-95 shadow-lg hover:shadow-xl text-lg"
            >
              <Calendar size={20} />
              Schedule a Free Strategy Call
            </a>
          </div>

          {/* Reassurance Text */}
          <div className="space-y-4 text-center">
            <div className="flex items-center justify-center gap-2 text-sm text-foreground/70">
              <Lock size={16} className="text-primary/60" />
              <span>No obligation consultation</span>
            </div>
            <p className="text-sm text-foreground/60 leading-relaxed">
              We'll review your project requirements, help you understand what's involved, and design the right architecture for your business. If it's not the right fit, we'll tell you.
            </p>
          </div>
        </div>

        {/* Confirmation Email */}
        {email && (
          <div className="mb-8 p-4 bg-background/50 rounded-lg border border-border/30 text-center">
            <p className="text-sm text-foreground/70">
              We've sent your estimate to <span className="font-medium text-foreground">{email}</span>
            </p>
          </div>
        )}

        {/* Secondary CTA */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-foreground/60 hover:text-foreground font-medium transition-colors duration-200"
          >
            Return to Site <ArrowRight size={16} />
          </Link>
        </div>

        {/* Hidden iClosed Calendar */}
        <script async src="https://calendar.iclosed.com/syntecho" />
      </div>
    </main>
  )
}
