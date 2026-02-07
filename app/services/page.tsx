import Link from 'next/link'
import type { Metadata } from 'next'
import { Globe, Users, Phone, CreditCard, Workflow, Shield, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Services - Vectris',
  description: 'Full-cycle software development services: custom web apps, CRM integrations, API automation, payments, and high-performance systems.',
}

const services = [
  {
    icon: Globe,
    title: 'Custom Software Development',
    description: 'From MVPs to enterprise platforms, we build custom web applications that scale with your business. Modern frameworks, clean code, and user-first design.',
    highlights: ['Web Applications', 'SaaS Platforms', 'Progressive Web Apps', 'E-Commerce'],
    href: '/services/custom-software-development',
  },
  {
    icon: Users,
    title: 'CRM Integration',
    description: 'Connect HubSpot, Salesforce, and other CRMs to your entire tech stack. Automate lead routing, data enrichment, and pipeline management.',
    highlights: ['HubSpot', 'Salesforce', 'Lead Routing', 'Data Enrichment'],
    href: '/services/crm-integration',
  },
  {
    icon: Phone,
    title: 'Call Tracking & Attribution',
    description: 'Know exactly which campaigns drive phone calls and revenue. We integrate call tracking with your CRM and analytics for full attribution.',
    highlights: ['CallRail', 'Dynamic Number Insertion', 'Campaign Attribution', 'ROI Tracking'],
    href: '/services/call-tracking-attribution',
  },
  {
    icon: CreditCard,
    title: 'Payments & Accounting',
    description: 'Automate the flow between Stripe, QuickBooks, and your systems. No more manual reconciliation or missed invoices.',
    highlights: ['Stripe', 'QuickBooks', 'Invoicing Automation', 'Reconciliation'],
    href: '/services/payments-accounting',
  },
  {
    icon: Workflow,
    title: 'API Integrations & Automation',
    description: 'Connect any system with custom APIs and automated workflows. Eliminate manual data entry and keep your tools in sync.',
    highlights: ['Custom APIs', 'Webhooks', 'ETL Pipelines', 'Workflow Automation'],
    href: '/services/api-integrations',
  },
  {
    icon: Shield,
    title: 'Cloud, Performance & Security',
    description: 'Cloudflare, AWS infrastructure, DDoS protection, and performance optimization to keep your systems fast, secure, and always available.',
    highlights: ['Cloudflare', 'AWS/Azure/GCP', 'DDoS Protection', 'Performance Tuning'],
    href: '/services/cloud-performance-security',
  },
]

export default function ServicesPage() {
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Services</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Everything you need to{' '}
              <span className="gradient-text">build, connect, and scale</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              From custom applications to complex integrations, we deliver the full spectrum of
              software development services.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 80}>
                <Link
                  href={service.href}
                  className="card-glow group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-8"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">{service.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-lg border border-border/50 bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more <ArrowRight className="h-4 w-4" />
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
              Not sure which service you need?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Talk to our engineers. We&apos;ll assess your systems and recommend the right approach.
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
