'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { cn } from '@/lib/utils'

const filters = ['All', 'CRM', 'Payments', 'Performance', 'Automation', 'E-Commerce']

const caseStudies = [
  {
    title: 'E-Commerce Platform Overhaul',
    client: 'National Retailer',
    industry: 'Retail',
    service: 'Payments',
    problem: 'Stripe payments not syncing with QuickBooks, causing 20+ hours of manual reconciliation weekly. The finance team was spending entire days matching transactions.',
    solution: 'Built an automated Stripe-to-QuickBooks pipeline with real-time sync, error handling, and automatic retry logic. Added a reconciliation dashboard for the finance team.',
    outcome: 'Reduced manual work by 95% and eliminated reconciliation errors. The finance team now handles 3x the transaction volume with the same headcount.',
    stats: [
      { label: 'Manual work reduced', value: '95%' },
      { label: 'Errors eliminated', value: '100%' },
      { label: 'Time saved weekly', value: '20hrs' },
    ],
  },
  {
    title: 'CRM Migration & Integration',
    client: 'B2B SaaS Company',
    industry: 'Technology',
    service: 'CRM',
    problem: 'Leads from 5 sources not syncing to Salesforce, causing sales team to miss 30% of opportunities. Data was scattered across spreadsheets and disconnected tools.',
    solution: 'Unified all lead sources into a single Salesforce pipeline with automated enrichment, deduplication, and intelligent routing based on lead score and territory.',
    outcome: 'Increased lead capture by 40% and reduced response time to under 5 minutes. Sales pipeline visibility went from fragmented to real-time.',
    stats: [
      { label: 'Lead capture increase', value: '40%' },
      { label: 'Response time', value: '<5min' },
      { label: 'Pipeline visibility', value: '100%' },
    ],
  },
  {
    title: 'High-Traffic Performance Fix',
    client: 'Media Company',
    industry: 'Media',
    service: 'Performance',
    problem: 'Site crashing during campaigns with 50k+ concurrent visitors, losing $200k+ per incident. The hosting infrastructure could not handle traffic spikes.',
    solution: 'Implemented Cloudflare CDN, edge caching, auto-scaling on AWS, and DDoS protection. Rebuilt critical pages for static generation where possible.',
    outcome: 'Zero downtime during peak traffic and 3x faster page loads. The site now handles 200k+ concurrent visitors without breaking a sweat.',
    stats: [
      { label: 'Downtime', value: '0' },
      { label: 'Page load improvement', value: '3x' },
      { label: 'Max concurrent users', value: '200k+' },
    ],
  },
  {
    title: 'Multi-System Data Sync',
    client: 'Healthcare Provider',
    industry: 'Healthcare',
    service: 'Automation',
    problem: 'Patient data scattered across 4 disconnected systems. Staff manually re-entering data 50+ times per day, causing errors and compliance risks.',
    solution: 'Built a real-time data sync layer connecting all systems via custom APIs with conflict resolution, audit logging, and HIPAA-compliant encryption.',
    outcome: 'Eliminated manual data entry across all systems. Error rate dropped from 12% to under 0.1%. Passed compliance audit with zero findings.',
    stats: [
      { label: 'Manual entry eliminated', value: '100%' },
      { label: 'Error rate', value: '<0.1%' },
      { label: 'Compliance findings', value: '0' },
    ],
  },
  {
    title: 'Custom Customer Portal',
    client: 'Financial Services Firm',
    industry: 'Finance',
    service: 'E-Commerce',
    problem: 'Clients calling support 10+ times/month for basic account inquiries. Support team overwhelmed, response times averaging 48 hours.',
    solution: 'Built a self-service customer portal with account management, document access, payment history, and secure messaging. Integrated with existing CRM and billing systems.',
    outcome: 'Support tickets reduced by 60%. Client satisfaction scores increased from 3.2 to 4.7 out of 5. Support team can now focus on complex issues.',
    stats: [
      { label: 'Support tickets reduced', value: '60%' },
      { label: 'Satisfaction score', value: '4.7/5' },
      { label: 'Response time', value: '<4hrs' },
    ],
  },
  {
    title: 'Marketing Attribution System',
    client: 'Multi-Location Services',
    industry: 'Services',
    service: 'CRM',
    problem: 'No visibility into which marketing channels drove phone calls. Spending $500k/month on ads without knowing ROI. Budget allocation was guesswork.',
    solution: 'Implemented CallRail with dynamic number insertion, integrated with HubSpot and Google Analytics. Built custom attribution dashboards with cost-per-acquisition metrics.',
    outcome: 'Full attribution for 95% of calls. Reallocated $150k/month from underperforming channels to high-ROI campaigns. Overall lead cost dropped 35%.',
    stats: [
      { label: 'Call attribution', value: '95%' },
      { label: 'Budget reallocated', value: '$150k/mo' },
      { label: 'Lead cost reduction', value: '35%' },
    ],
  },
]

export default function CaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? caseStudies
    : caseStudies.filter((cs) => cs.service === activeFilter)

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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Case Studies</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Real results for{' '}
              <span className="gradient-text">real businesses</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              See how we&apos;ve helped businesses solve complex integration challenges,
              improve performance, and automate their operations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-10 flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    'rounded-lg px-4 py-2 text-sm font-medium transition-all',
                    activeFilter === filter
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                      : 'border border-border/50 bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-2">
            {filtered.map((study, index) => (
              <FadeIn key={study.title} delay={index * 80}>
                <div className="card-glow flex h-full flex-col rounded-2xl border border-border/50 bg-card p-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {study.service}
                    </span>
                    <span className="text-xs text-muted-foreground">{study.industry}</span>
                  </div>

                  <h2 className="text-xl font-bold text-foreground">{study.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{study.client}</p>

                  <div className="mt-5 flex-1 space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-destructive/80">Problem</p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/80">{study.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">Solution</p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/80">{study.solution}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Outcome</p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/80">{study.outcome}</p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border/50 pt-6">
                    {study.stats.map((stat) => (
                      <div key={stat.label} className="text-center">
                        <p className="text-xl font-bold gradient-text">{stat.value}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
                      </div>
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
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Let&apos;s discuss your project. We&apos;ll analyze your current setup and show you
              how we can deliver measurable improvements.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Talk to an Engineer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
