'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { cn } from '@/lib/utils'

const filters = ['All', 'Professional Services', 'Marketing Agencies', 'Healthcare', 'Finance', 'Construction', 'Events']

const projects = [
  {
    title: 'Unified Operations Platform',
    client: 'Mid-Market Consulting Firm',
    industry: 'Professional Services',
    description: 'Replaced 8 disconnected tools with a unified Odoo-based platform connecting CRM, project management, time tracking, and billing.',
    results: ['60% reduction in admin time', '3x faster invoicing', 'Single source of truth for all client data'],
    platforms: ['Odoo', 'Stripe', 'QuickBooks'],
    color: 'oklch(0.7 0.18 250)',
  },
  {
    title: 'Multi-Client Reporting Engine',
    client: 'Digital Marketing Agency',
    industry: 'Marketing Agencies',
    description: 'Built an automated reporting pipeline pulling from Google Ads, Meta, HubSpot, and Google Analytics into white-labeled client dashboards.',
    results: ['Saved 15+ hours/week on reporting', 'Real-time campaign visibility', 'Automated budget pacing alerts'],
    platforms: ['HubSpot', 'Google Ads', 'Meta Ads', 'Next.js'],
    color: 'oklch(0.7 0.19 340)',
  },
  {
    title: 'Patient Intake & Scheduling',
    client: 'Multi-Location Healthcare Group',
    industry: 'Healthcare',
    description: 'HIPAA-compliant patient portal with digital intake, automated scheduling, and EHR integration across 12 locations.',
    results: ['90% digital intake adoption', '40% fewer no-shows', 'Zero HIPAA incidents'],
    platforms: ['React', 'Node.js', 'AWS (HIPAA)', 'Twilio'],
    color: 'oklch(0.72 0.15 195)',
  },
  {
    title: 'Loan Origination Automation',
    client: 'Fintech Lending Company',
    industry: 'Finance',
    description: 'Digital loan application platform with AI-powered document verification, automated underwriting workflows, and real-time pipeline dashboards.',
    results: ['5x faster application processing', '70% reduction in manual review', 'Real-time compliance tracking'],
    platforms: ['Odoo', 'Stripe', 'Plaid', 'OpenAI'],
    color: 'oklch(0.72 0.19 145)',
  },
  {
    title: 'Field-to-Office Workflow',
    client: 'Regional General Contractor',
    industry: 'Construction',
    description: 'Job management platform connecting field crews with the back office. Real-time job costing, mobile daily logs, and automated invoicing.',
    results: ['2-day faster invoice turnaround', 'Real-time job profitability', 'Eliminated paper field reports'],
    platforms: ['Odoo', 'QuickBooks', 'React Native'],
    color: 'oklch(0.75 0.18 60)',
  },
  {
    title: 'Venue Management Platform',
    client: 'Event Management Company',
    industry: 'Events',
    description: 'Multi-venue booking, vendor coordination, and event operations platform with real-time staffing dashboards and automated communications.',
    results: ['50% fewer scheduling conflicts', 'Automated vendor onboarding', 'Real-time event P&L tracking'],
    platforms: ['Next.js', 'Stripe', 'Twilio', 'PostgreSQL'],
    color: 'oklch(0.58 0.23 290)',
  },
]

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.industry === activeFilter)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Work</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Systems We&apos;ve{' '}
              <span className="gradient-text">Built & Shipped</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              Real projects, real results. See how we&apos;ve helped companies replace broken
              systems with connected platforms that drive growth.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filters + Projects */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-10 flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                    activeFilter === filter
                      ? 'border-primary bg-primary/20 text-primary'
                      : 'border-border/50 bg-card text-foreground/60 hover:border-primary/50 hover:text-foreground'
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-2">
            {filtered.map((project, index) => (
              <FadeIn key={project.title} delay={index * 80}>
                <div className="card-glow flex h-full flex-col rounded-2xl border border-border/50 bg-card p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: project.color }} />
                    <span className="text-xs font-medium uppercase tracking-wider text-foreground/40">{project.industry}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  <p className="mt-1 text-sm text-foreground/50">{project.client}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/60">
                    {project.description}
                  </p>

                  {/* Results */}
                  <div className="mt-6 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">Key Results</p>
                    {project.results.map((result, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.color }} />
                        <span className="text-sm text-foreground/70">{result}</span>
                      </div>
                    ))}
                  </div>

                  {/* Platforms */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.platforms.map((p) => (
                      <span key={p} className="rounded-lg border border-border/50 bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Want results like these?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              Get a free assessment and we&apos;ll map out what a connected system looks like for your business.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/tools/ai-readiness-assessment"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Get a Free Assessment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
