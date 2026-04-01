import Link from 'next/link'
import type { Metadata } from 'next'
import { Cog, Code, Workflow, LayoutDashboard, Headphones, ArrowRight, Users, Plug } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services/',
  },
  title: 'Software Development Services | Custom, AI, API, ERP | Syntecho',
  description: 'Professional software development services including custom applications, AI automation, API integration, ERP consulting, and business systems engineering. Get a free assessment.',
  keywords: 'software development services, custom software development, software consulting, web application development, SaaS development',
  openGraph: {
    title: 'Software Development Services | Syntecho',
    description: 'Full-cycle software engineering services for growing businesses',
    type: 'website',
  },
}

const coreServices = [
  {
    icon: Cog,
    title: 'Business Systems Engineering',
    description: 'We audit, architect, and connect your CRM, billing, and operations into a unified system. Stop managing disconnected tools and start running a real business engine.',
    highlights: ['Systems Audit', 'CRM Architecture', 'Data Pipeline Design', 'Tool Consolidation'],
    href: '/services/business-systems-engineering',
  },
  {
    icon: Code,
    title: 'Custom Software Development Services',
    description: 'Web apps, SaaS platforms, and internal tools built with modern frameworks. From MVP to enterprise scale, we write clean code that ships fast.',
    highlights: ['Web Applications', 'SaaS Platforms', 'Internal Tools', 'E-Commerce'],
    href: '/services/custom-software-development-services',
  },
  {
    icon: Workflow,
    title: 'API Integration Services',
    description: 'API integrations, workflow automation, and AI-powered processes that eliminate manual data entry and keep your entire stack in sync.',
    highlights: ['API Integrations', 'Workflow Automation', 'AI Processes', 'Data Sync'],
    href: '/services/api-integration-services',
  },
  {
    icon: LayoutDashboard,
    title: 'Portal Development Services',
    description: 'Client portals, admin dashboards, and reporting interfaces that give your team and customers real-time visibility into what matters.',
    highlights: ['Client Portals', 'Admin Dashboards', 'Reporting', 'Self-Service Tools'],
    href: '/services/portal-development-services',
  },
  {
    icon: Workflow,
    title: 'AI Automation Services',
    description: 'AI-powered automation, intelligent routing, and workflow optimization that reduce manual work, improve consistency, and scale operations.',
    highlights: ['AI Automation', 'Intelligent Routing', 'Workflow Optimization', 'Scaling'],
    href: '/services/ai-automation-services',
  },
]

const specializedServices = [
  {
    icon: Code,
    title: 'Custom Application Development',
    description: 'Bespoke software built exactly for your unique business processes. When off-the-shelf solutions do not fit, we build what you need.',
    highlights: ['Bespoke Software', 'Industry-Specific', 'Full Ownership'],
    href: '/services/custom-application-development',
  },
  {
    icon: Users,
    title: 'Software Development Consulting',
    description: 'Strategic technology guidance including architecture consulting, vendor selection, team building, and fractional CTO services.',
    highlights: ['Tech Strategy', 'Architecture Review', 'Fractional CTO'],
    href: '/services/software-development-consulting',
  },
  {
    icon: Plug,
    title: 'Odoo Consulting',
    description: 'Expert Odoo ERP/CRM implementation consulting, module selection, and optimization strategy for businesses standardizing on the Odoo platform.',
    highlights: ['Odoo Implementation', 'Module Strategy', 'ERP Consulting'],
    href: '/services/odoo-consulting',
  },
  {
    icon: Plug,
    title: 'Odoo Integration Services',
    description: 'Custom Odoo integrations, third-party system connections, and API development for businesses extending their Odoo platform.',
    highlights: ['Odoo Implementation', 'Custom Modules', 'Third-Party Integration'],
    href: '/services/odoo-integration-services',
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
              From systems architecture to AI automation, we deliver the full spectrum of
              software engineering services for growing businesses.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="relative pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Core Services</h2>
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((service, index) => (
              <FadeIn key={service.title} delay={index * 80}>
                <Link
                  href={service.href}
                  className="card-glow group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-8"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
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

      {/* Specialized Services Grid */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Specialized Services</h2>
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {specializedServices.map((service, index) => (
              <FadeIn key={service.title} delay={index * 80}>
                <Link
                  href={service.href}
                  className="card-glow group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-md border border-border/50 bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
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
