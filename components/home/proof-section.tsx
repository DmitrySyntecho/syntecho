import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const caseStudies = [
  {
    title: 'E-Commerce Platform Overhaul',
    problem: 'Stripe payments not syncing with QuickBooks, causing 20+ hours of manual reconciliation weekly.',
    solution: 'Built automated Stripe-to-QuickBooks pipeline with real-time sync and error handling.',
    outcome: 'Reduced manual work by 95% and eliminated reconciliation errors.',
    tag: 'Payments & Accounting',
  },
  {
    title: 'CRM Migration & Integration',
    problem: 'Leads from 5 sources not syncing to Salesforce, causing sales team to miss 30% of opportunities.',
    solution: 'Unified all lead sources into a single Salesforce pipeline with automated enrichment.',
    outcome: 'Increased lead capture by 40% and reduced response time to under 5 minutes.',
    tag: 'CRM Integration',
  },
  {
    title: 'High-Traffic Performance Fix',
    problem: 'Site crashing during campaigns with 50k+ concurrent visitors, losing $200k+ per incident.',
    solution: 'Implemented Cloudflare CDN, edge caching, auto-scaling, and DDoS protection.',
    outcome: 'Zero downtime during peak traffic and 3x faster page loads.',
    tag: 'Performance & Security',
  },
]

export function ProofSection() {
  return (
    <section className="section-light relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Case Studies</span>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
                Real results for real businesses
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              View all case studies <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {caseStudies.map((study, index) => (
            <FadeIn key={study.title} delay={index * 100}>
              <div className="card-light-glow flex h-full flex-col rounded-2xl border p-6" style={{ backgroundColor: 'oklch(1 0 0)', borderColor: 'oklch(0.9 0.01 285)' }}>
                <span className="mb-3 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {study.tag}
                </span>
                <h3 className="text-lg font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>{study.title}</h3>

                <div className="mt-4 flex-1 space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'oklch(0.5 0.02 285)' }}>Problem</p>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'oklch(0.3 0.02 285)' }}>{study.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'oklch(0.5 0.02 285)' }}>Solution</p>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'oklch(0.3 0.02 285)' }}>{study.solution}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'oklch(0.5 0.02 285)' }}>Outcome</p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-primary">{study.outcome}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
