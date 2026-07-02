import Link from 'next/link'
import type { Metadata } from 'next'
import { Briefcase, Megaphone, Stethoscope, DollarSign, HardHat, CalendarCheck, ArrowRight, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries',
  },
  title: 'Industry-Specific Software Solutions | Syntecho',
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
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col gap-5">
              <FadeIn>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Industries</span>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                  Software Built for Your Industry
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  We bring domain knowledge to every engagement — understanding the tools, workflows, and compliance requirements specific to your industry before writing a line of code.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Deep expertise across 10+ industry verticals',
                    'Industry-specific compliance and security built in',
                    'Pre-vetted integrations for your sector\'s toolstack',
                    'Systems designed around how your business actually works',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={330}>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
                  >
                    Discuss Your Industry <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/tools/ai-readiness-assessment"
                    className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
                  >
                    Get an Assessment
                  </Link>
                </div>
              </FadeIn>
            </div>
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { value: '10+', label: 'Industries Served' },
                { value: '50+', label: 'Projects Delivered' },
                { value: '99%', label: 'Client Retention' },
                { value: 'HIPAA', label: 'Compliance Ready' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm">
                  <div className="gradient-text-bright text-3xl font-bold">{s.value}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{s.label}</div>
                </div>
              ))}
            </FadeIn>
          </div>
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
