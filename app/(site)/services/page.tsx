import Link from 'next/link';
import type { Metadata } from 'next';
import { Cog, Code, Workflow, LayoutDashboard, Headphones, ArrowRight, Users, Plug, CheckCircle2 } from 'lucide-react';
import { FadeIn } from '@/components/fade-in';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services',
  },
  title: 'Software Development Services | Custom, AI, API, ERP | Syntecho',
  description:
    'Professional software development services including custom applications, AI automation, API integration, ERP consulting, and business systems engineering. Get a free assessment.',
  keywords:
    'software development services, custom software development, software consulting, web application development, SaaS development',
  openGraph: {
    title: 'Software Development Services | Syntecho',
    description: 'Full-cycle software engineering services for growing businesses',
    type: 'website',
  },
};

const coreServices = [
  {
    icon: Cog,
    title: 'Business Systems Engineering',
    description:
      'We audit, architect, and connect your CRM, billing, and operations into a unified system. Stop managing disconnected tools and start running a real business engine.',
    highlights: ['Systems Audit', 'CRM Architecture', 'Data Pipeline Design', 'Tool Consolidation'],
    href: '/services/business-systems-engineering',
  },
  {
    icon: Code,
    title: 'Custom Software Development Services',
    description:
      'Web apps, SaaS platforms, and internal tools built with modern frameworks. From MVP to enterprise scale, we write clean code that ships fast.',
    highlights: ['Web Applications', 'SaaS Platforms', 'Internal Tools', 'E-Commerce'],
    href: '/services/custom-software-development-services',
  },
  {
    icon: Workflow,
    title: 'API Integration Services',
    description:
      'API integrations, workflow automation, and AI-powered processes that eliminate manual data entry and keep your entire stack in sync.',
    highlights: ['API Integrations', 'Workflow Automation', 'AI Processes', 'Data Sync'],
    href: '/services/api-integration-services',
  },
  {
    icon: LayoutDashboard,
    title: 'Portal Development Services',
    description:
      'Client portals, admin dashboards, and reporting interfaces that give your team and customers real-time visibility into what matters.',
    highlights: ['Client Portals', 'Admin Dashboards', 'Reporting', 'Self-Service Tools'],
    href: '/services/portal-development-services',
  },
  {
    icon: Workflow,
    title: 'AI Automation Services',
    description:
      'AI-powered automation, intelligent routing, and workflow optimization that reduce manual work, improve consistency, and scale operations.',
    highlights: ['AI Automation', 'Intelligent Routing', 'Workflow Optimization', 'Scaling'],
    href: '/services/ai-automation-services',
  },
];

const specializedServices = [
  {
    icon: Code,
    title: 'Custom Application Development',
    description:
      'Bespoke software built exactly for your unique business processes. When off-the-shelf solutions do not fit, we build what you need.',
    highlights: ['Bespoke Software', 'Industry-Specific', 'Full Ownership'],
    href: '/services/custom-application-development',
  },
  {
    icon: Users,
    title: 'Software Development Consulting',
    description:
      'Strategic technology guidance including architecture consulting, vendor selection, team building, and fractional CTO services.',
    highlights: ['Tech Strategy', 'Architecture Review', 'Fractional CTO'],
    href: '/services/software-development-consulting',
  },
  {
    icon: Plug,
    title: 'Odoo Consulting',
    description:
      'Expert Odoo ERP/CRM implementation consulting, module selection, and optimization strategy for businesses standardizing on the Odoo platform.',
    highlights: ['Odoo Implementation', 'Module Strategy', 'ERP Consulting'],
    href: '/services/odoo-consulting',
  },
  {
    icon: Plug,
    title: 'Odoo Integration Services',
    description:
      'Custom Odoo integrations, third-party system connections, and API development for businesses extending their Odoo platform.',
    highlights: ['Odoo Implementation', 'Custom Modules', 'Third-Party Integration'],
    href: '/services/odoo-integration-services',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col gap-5">
              <FadeIn>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Services</span>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                  Full-Cycle Software Engineering Services
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  From custom software and AI automation to ERP implementation and platform integrations — we build the
                  systems that power business operations.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Custom software, SaaS, and internal tools built to spec',
                    'AI automation and intelligent workflow systems',
                    'ERP implementation and business platform integrations',
                    'Dedicated engineering teams and fractional CTO services',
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
                    Start a Project <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/tools/ai-readiness-assessment"
                    className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
                  >
                    Free Assessment
                  </Link>
                </div>
              </FadeIn>
            </div>
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { value: '50+', label: 'Projects' },
                { value: '99%', label: 'Retention' },
                { value: '4-8mo', label: 'Time to Launch' },
                { value: '24/7', label: 'Support' },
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
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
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
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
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
  );
}
