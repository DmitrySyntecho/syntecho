import Link from 'next/link'
import type { Metadata } from 'next'
import { Briefcase, Megaphone, Stethoscope, DollarSign, HardHat, CalendarCheck, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries',
  },
  title: 'Industry-Specific Software Solutions | Healthcare, Finance, Construction | Syntecho',
  description: 'Syntecho provides industry-specific software solutions for professional services, marketing agencies, healthcare, finance, construction, events, logistics, real estate, and insurance.',
}

const industries = [
  {
    icon: Briefcase,
    title: 'Professional Services',
    description: 'Project management, time tracking, client portals, and proposal-to-invoice workflows for consulting, accounting, and advisory firms.',
    highlights: ['Client Portals', 'Project Management', 'Time & Billing', 'CRM Automation'],
    href: '/industries/professional-services-software-development',
    color: 'oklch(0.7 0.18 250)',
  },
  {
    icon: Megaphone,
    title: 'Marketing Agencies',
    description: 'Client reporting, campaign automation, multi-platform CRM pipelines, and agency management systems that scale.',
    highlights: ['Client Reporting', 'Campaign Automation', 'CRM Pipelines', 'Resource Planning'],
    href: '/industries/marketing-agencies-software-development',
    color: 'oklch(0.7 0.19 340)',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare',
    description: 'HIPAA-compliant patient portals, EHR integrations, scheduling automation, and non-clinical operations dashboards.',
    highlights: ['Patient Portals', 'EHR Integration', 'Scheduling', 'HIPAA Compliance'],
    href: '/industries/healthcare-software-development',
    color: 'oklch(0.72 0.15 195)',
  },
  {
    icon: DollarSign,
    title: 'Finance & Lending',
    description: 'Loan origination platforms, compliance workflows, payment automation, and financial reporting dashboards.',
    highlights: ['Loan Origination', 'Compliance', 'Payment Automation', 'Reporting'],
    href: '/industries/finance-lending-operations-software',
    color: 'oklch(0.72 0.19 145)',
  },
  {
    icon: HardHat,
    title: 'Construction & Trades',
    description: 'Job management, estimating, scheduling, dispatch, and field-to-office workflow automation for contractors and trades.',
    highlights: ['Job Management', 'Estimating', 'Dispatch', 'Field Automation'],
    href: '/industries/construction-trades-software',
    color: 'oklch(0.75 0.18 60)',
  },
  {
    icon: CalendarCheck,
    title: 'Events & Operations',
    description: 'Venue management, event scheduling, vendor coordination, ticketing, and attendee engagement platforms.',
    highlights: ['Venue Management', 'Scheduling', 'Vendor Portals', 'Ticketing'],
    href: '/industries/events-operations-software',
    color: 'oklch(0.58 0.23 290)',
  },
]

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="absolute bottom-10 right-1/4 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[140px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Industries</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Software Built for{' '}
              <span className="gradient-text">Your Industry</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              We bring deep domain knowledge to every engagement. Our teams understand the tools,
              workflows, and compliance requirements specific to your industry.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <FadeIn key={industry.title} delay={index * 80}>
                <Link
                  href={industry.href}
                  className="card-glow group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-8"
                >
                  <div
                    className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl ring-1"
                    style={{
                      backgroundColor: industry.color.replace(')', ' / 0.15)'),
                      boxShadow: `0 0 0 1px ${industry.color.replace(')', ' / 0.25)')}`,
                    }}
                  >
                    <industry.icon className="h-7 w-7" style={{ color: industry.color }} />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">{industry.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/60">
                    {industry.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {industry.highlights.map((h) => (
                      <span key={h} className="rounded-lg border border-border/50 bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold opacity-0 transition-opacity group-hover:opacity-100" style={{ color: industry.color }}>
                    View solutions <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Don&apos;t see your industry?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              We work with businesses across many verticals. Get an assessment
              and we&apos;ll show you how we can help.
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
