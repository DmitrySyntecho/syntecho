import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, TrendingUp, Users, Wrench, RefreshCw, Zap } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Solutions - Vectris',
  description: 'Business solutions: Lead-to-Cash systems, customer portals, internal tools, data sync, and high-traffic websites.',
}

const solutions = [
  {
    id: 'lead-to-cash',
    icon: TrendingUp,
    title: 'Lead-to-Cash Systems',
    description: 'Connect your entire revenue pipeline from first touch to closed deal to paid invoice. CRM, payments, and accounting in one seamless flow.',
    features: [
      'End-to-end pipeline visibility',
      'Automated lead scoring and routing',
      'Quote-to-cash automation',
      'Revenue attribution by channel',
      'Real-time sales dashboards',
    ],
    tools: ['HubSpot', 'Salesforce', 'Stripe', 'QuickBooks'],
  },
  {
    id: 'customer-portals',
    icon: Users,
    title: 'Customer Portals',
    description: 'Self-service portals that let your clients manage accounts, view invoices, submit tickets, and access documents without calling your team.',
    features: [
      'Secure user authentication',
      'Invoice and payment history',
      'Support ticket management',
      'Document sharing and signing',
      'Custom dashboards per client',
    ],
    tools: ['React', 'Next.js', 'Stripe', 'Auth0'],
  },
  {
    id: 'internal-tools',
    icon: Wrench,
    title: 'Internal Tools',
    description: 'Admin panels, reporting dashboards, and workflow tools that replace spreadsheets and save your team hours every day.',
    features: [
      'Custom admin panels',
      'Automated reporting',
      'Approval workflows',
      'Role-based access control',
      'Integration with existing tools',
    ],
    tools: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'data-sync',
    icon: RefreshCw,
    title: 'Data Sync',
    description: 'Keep all your systems in sync with real-time data pipelines. No more manual exports, CSV imports, or conflicting records.',
    features: [
      'Real-time bi-directional sync',
      'Conflict resolution logic',
      'Data transformation and mapping',
      'Error handling and retry',
      'Audit logging and monitoring',
    ],
    tools: ['Custom APIs', 'Webhooks', 'AWS Lambda', 'PostgreSQL'],
  },
  {
    id: 'high-traffic',
    icon: Zap,
    title: 'High-Traffic Websites',
    description: 'Websites built to handle massive traffic spikes from campaigns, launches, and viral moments without going down or slowing down.',
    features: [
      'CDN and edge caching',
      'Auto-scaling infrastructure',
      'Sub-second page loads',
      'DDoS protection',
      'Real-time performance monitoring',
    ],
    tools: ['Next.js', 'Cloudflare', 'AWS', 'Vercel'],
  },
]

export default function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 right-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Solutions</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Systems that{' '}
              <span className="gradient-text">solve real problems</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We don&apos;t just build software. We build connected systems that solve
              specific business challenges and deliver measurable ROI.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Solution Tiles */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="space-y-20">
            {solutions.map((solution, index) => (
              <div key={solution.id} id={solution.id}>
                <FadeIn>
                  <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${index % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}>
                    <div className={index % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                        <solution.icon className="h-7 w-7 text-primary" />
                      </div>
                      <h2 className="mt-5 text-2xl font-bold text-foreground md:text-3xl">{solution.title}</h2>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{solution.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {solution.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-border/50 bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/contact"
                        className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                      >
                        Discuss this solution <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                    <div className={index % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                      <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Key Features</h3>
                        <ul className="space-y-3">
                          {solution.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-3">
                              <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                              <span className="text-sm text-foreground/80">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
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
              Have a challenge that doesn&apos;t fit neatly into a box?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              We build custom solutions. Tell us about your problem and we&apos;ll design a system that solves it.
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
