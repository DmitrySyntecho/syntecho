import Link from 'next/link'
import type { Metadata } from 'next'
import { Plug, ArrowRight, Database, Zap, TrendingUp, Shield, CheckCircle2, AlertCircle, BarChart3, Clock, Users, Code } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/services/api-integration-services',
  },
  title: 'API Integration Services | Syntecho',
  description: 'Syntecho provides API integration services that help businesses connect software, automate data flow, reduce manual work, and improve how systems work together across operations.',
  keywords: 'api integration services, api integration company, api integration solutions, business api integration, custom api integration, system integration services, software api integration, enterprise api integration',
  openGraph: {
    title: 'API Integration Services | Syntecho',
    description: 'Connect your business systems with practical API integration solutions',
    type: 'website',
  },
}

const useCases = [
  {
    icon: Database,
    title: 'Systems Don\'t Talk Well',
    description: 'CRM, ERP, accounting, and operational tools operate in silos. Manual data export and re-entry creates errors and workflow delays.',
  },
  {
    icon: AlertCircle,
    title: 'Too Much Manual Data Entry',
    description: 'Teams manually enter the same information across multiple systems. This wastes time, introduces errors, and slows operations.',
  },
  {
    icon: Code,
    title: 'Existing Connectors Are Limited',
    description: 'Standard integrations don\'t handle your specific business rules, edge cases, or workflow nuances.',
  },
  {
    icon: TrendingUp,
    title: 'Reporting Is Fragmented',
    description: 'Your dashboard pulls data from disconnected sources, creating inconsistency and manual reconciliation work.',
  },
  {
    icon: Clock,
    title: 'Processes Slow When Systems Grow',
    description: 'As you add more tools, manual work between systems increases exponentially.',
  },
  {
    icon: Shield,
    title: 'Data Consistency Issues',
    description: 'The same information exists in different forms across systems, making it hard to trust operational data.',
  },
]

const solutionTypes = [
  {
    title: 'ERP to CRM Integrations',
    description: 'Sync customer data, orders, and transactions between your ERP (NetSuite, Odoo, SAP) and CRM (Salesforce, HubSpot). Orders flow from CRM to fulfillment automatically.',
    icon: Database,
  },
  {
    title: 'CRM to Finance System Integrations',
    description: 'Connect CRM data to accounting software (QuickBooks, Xero). Invoices and payments sync automatically; revenue reporting stays consistent.',
    icon: TrendingUp,
  },
  {
    title: 'Portal and Dashboard Integrations',
    description: 'Build customer and vendor portals that connect to backend systems. Portals show real-time data from ERP, CRM, and order systems without manual updates.',
    icon: BarChart3,
  },
  {
    title: 'Payment and Billing Integrations',
    description: 'Connect payment processors, billing systems, and accounting. Transactions flow from payment to accounting automatically with proper categorization.',
    icon: TrendingUp,
  },
  {
    title: 'Operational Workflow Integrations',
    description: 'API-connected workflows where status changes, approvals, or events in one system trigger actions in another—no manual handoffs.',
    icon: Zap,
  },
  {
    title: 'Reporting and Analytics Integrations',
    description: 'Sync data from multiple systems into data warehouses or BI platforms. Unified reporting without manual data pulls and merges.',
    icon: BarChart3,
  },
  {
    title: 'Custom Application Integrations',
    description: 'Connect custom apps, legacy systems, and specialized tools. When standard connectors don\'t exist, we build what you need.',
    icon: Code,
  },
  {
    title: 'Multi-System Business Process Integrations',
    description: 'Complex workflows where data and actions flow across 3+ systems: quote-to-cash, procure-to-pay, order-to-delivery.',
    icon: Plug,
  },
]

const benefits = [
  'Less manual work and duplicate data entry across systems',
  'Better data consistency across CRM, ERP, finance, and operations',
  'Faster workflow execution without manual handoffs',
  'Better operational visibility with unified reporting',
  'Reduced errors from manual data transfer',
  'Scalability without proportional increase in manual work',
]

const industries = [
  { name: 'Logistics', href: '/logistics-software-development' },
  { name: 'Healthcare', href: '/healthcare-software-development' },
  { name: 'Insurance', href: '/industries/insurance' },
  { name: 'Real Estate', href: '/industries/real-estate' },
  { name: 'Fintech', href: '/fintech-software-development' },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
]

const faqs = [
  {
    question: 'What are API integration services?',
    answer: 'API integration services help businesses connect software systems so data flows automatically instead of manual export and re-entry. We design and build integrations between ERP, CRM, finance, portals, operational tools, and custom applications. The goal is less manual work, better data consistency, and faster business processes.',
  },
  {
    question: 'Why do businesses need custom API integration services?',
    answer: 'Many businesses have unique workflows, data requirements, and business rules that standard integrations can\'t handle. Custom API integrations are built specifically for your systems, data structure, and operational needs. They handle edge cases and complex workflows that off-the-shelf connectors can\'t address.',
  },
  {
    question: 'Can you integrate our existing software systems?',
    answer: 'Yes. If your system has an API (most modern business software does), we can integrate it. This includes ERP systems (NetSuite, Odoo, SAP), CRM platforms (Salesforce, HubSpot), accounting software (QuickBooks, Xero), eCommerce platforms, and custom applications. We assess what\'s available and design the integration approach.',
  },
  {
    question: 'What is the difference between API integration and automation?',
    answer: 'API integration connects systems so data flows between them automatically. Automation uses that integration to trigger actions or workflows. For example, API integration connects your CRM to your ERP; <Link href="/services/ai-automation-services" className="text-primary hover:underline">automation</Link> might trigger an order to be created in the ERP when a quote is closed in the CRM. They work together but serve different purposes.',
  },
  {
    question: 'Do API integrations help reduce manual work?',
    answer: 'Yes. API integrations eliminate manual data export, re-entry, and duplicate entry across systems. Instead of teams manually copying information, integrations handle it automatically. This saves time, reduces errors, and lets your team focus on higher-value work.',
  },
  {
    question: 'What if standard integrations are not enough?',
    answer: 'Standard integrations (zapier, pre-built connectors) handle common workflows but often fall short for complex business processes or unique data requirements. When standard integrations aren\'t enough, we design and build custom API integrations tailored to your specific needs, data structures, and business rules.',
  },
]

export default function APIIntegrationServices() {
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Integration Solutions</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              API Integration Services for Connected Business Systems
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              We help businesses connect software, automate data flow, reduce manual work, and improve how systems operate together through practical API integration solutions.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/qualify?type=api-integration-qualification"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book an Integration Strategy Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Explore Related Services
              </Link>
            </div>

            <div className="mt-6 text-sm text-foreground/60">
              Based in <Link href="/west-palm-beach" className="text-primary hover:underline">West Palm Beach</Link>, serving South Florida and beyond.
            </div>

            {/* Hero Support Points */}
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5 text-sm">
              {[
                'Connect business-critical systems',
                'Reduce manual work and duplicate entry',
                'Improve workflow and data flow',
                'Support ERP, CRM, finance, and operations',
                'Build custom integrations where standard connectors fall short',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-left text-xs md:text-sm">
                  <CheckCircle2 size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">{point}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What We Solve Section */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Why API Integration Matters</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                API Integration Services That Support Real Operations
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Many businesses use multiple tools across sales, operations, finance, customer management, reporting, and internal workflows. The problem is when systems don't communicate well, forcing manual work, duplicate entry, errors, and disconnected execution. Syntecho is a practical partner for connected operations.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {useCases.map((useCase, index) => (
                <FadeIn key={useCase.title} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-colors">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <useCase.icon size={24} className="text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{useCase.title}</h3>
                    <p className="text-sm text-foreground/60">{useCase.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What We Include Section */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Our Services</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                What Our API Integration Services Can Include
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                { title: 'System-to-System Integrations', description: 'Connect ERP to CRM, CRM to finance, portals to backend systems—clean data flow between any two or more platforms.' },
                { title: 'ERP, CRM, and Finance Platform Integrations', description: 'Specialized integrations with NetSuite, Odoo, Salesforce, HubSpot, QuickBooks, Xero, and other critical business systems.' },
                { title: 'Workflow-Triggered API Connections', description: 'API connections that respond to events: when status changes in one system, trigger action in another automatically.' },
                { title: 'Custom Integration Logic', description: 'Business rules, data transformation, conflict resolution, and edge case handling specific to your operations.' },
                { title: 'Data Sync and Transfer Automation', description: 'Continuous or scheduled data synchronization between systems without manual intervention.' },
                { title: 'Internal Tools and Portal Integrations', description: 'Custom portals, dashboards, and internal tools connected to backend systems with real-time data.' },
              ].map((service, index) => (
                <FadeIn key={service.title} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-background/50">
                    <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Zap size={18} className="text-primary" />
                      {service.title}
                    </h3>
                    <p className="text-sm text-foreground/60">{service.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solution Types */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Integration Solutions</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Types of API Integration Solutions We Help Build
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {solutionTypes.map((type, index) => (
                <FadeIn key={type.title} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 transition-colors">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <type.icon size={20} className="text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{type.title}</h3>
                    <p className="text-sm text-foreground/60">{type.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Our Approach */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Our Process</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Our Approach to API Integration Services
              </h2>
            </div>

            <div className="space-y-6">
              {[
                { title: 'Start with process, not just endpoints', description: 'We map your actual workflows first. Integration design follows from how you operate, not the other way around.' },
                { title: 'Define the right data flow', description: 'We identify what data needs to move, when it moves, what transformations are needed, and how to handle conflicts.' },
                { title: 'Account for business rules and edge cases', description: 'Real integrations handle the unusual situations: exceptions, data mismatches, incomplete information. We plan for these.' },
                { title: 'Build for operational reliability', description: 'Integrations must run reliably. We implement error handling, monitoring, and recovery so integrations work even when things go wrong.' },
                { title: 'Design for future growth', description: 'Your integration architecture should support new systems and processes without major redesign.' },
              ].map((item, index) => (
                <FadeIn key={item.title} delay={index * 50}>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 border border-primary/30">
                        <span className="font-semibold text-sm text-primary">{index + 1}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                      <p className="text-foreground/60">{item.description}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Impact</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Benefits of API Integration Services
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, index) => (
                <FadeIn key={benefit} delay={index * 50}>
                  <div className="flex gap-3">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80">{benefit}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Industries */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Industry Experience</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Industries That Benefit From API Integration Services
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Complex workflows and multi-system operations are common across industries. API integration services apply everywhere systems need to work together.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {industries.map((industry) => (
                <FadeIn key={industry.name}>
                  <Link
                    href={industry.href}
                    className="p-4 rounded-lg border border-border/50 bg-background/50 hover:border-primary/30 hover:bg-card/50 transition-colors text-center font-medium text-foreground group"
                  >
                    {industry.name}
                    <ArrowRight size={16} className="inline ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <div className="mb-16 text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Questions?</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <FadeIn key={faq.question} delay={index * 50}>
                  <details className="group rounded-lg border border-border/50 bg-card/30 p-6 hover:border-primary/30 transition-colors cursor-pointer">
                    <summary className="flex items-center justify-between font-semibold text-foreground">
                      {faq.question}
                      <span className="transition-transform group-open:rotate-180">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-4 text-foreground/70 leading-relaxed">{faq.answer}</p>
                  </details>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Services */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16 text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Related Services</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Explore Our Complete Service Portfolio
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service, index) => (
                <FadeIn key={service.title} delay={index * 50}>
                  <Link
                    href={service.href}
                    className="group p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 hover:bg-card/50 transition-all"
                  >
                    <h3 className="font-semibold text-foreground flex items-center justify-between mb-2">
                      {service.title}
                      <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-foreground/60">Learn more about this service</p>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-6">
              Need Your Systems to Work Together More Effectively?
            </h2>
            <p className="text-lg text-foreground/60 mb-8 leading-relaxed">
              Disconnected workflows, multiple tools, and manual data transfer drain team productivity. Let's define and build the right integration solution for your business.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/qualify?type=api-integration-qualification"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book an Integration Strategy Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Request an Integration Review
              </Link>
            </div>

            <p className="mt-8 text-sm text-foreground/60">
              As a <Link href="/" className="text-primary hover:underline">custom software development company</Link>, Syntecho designs and builds API integrations that keep your business systems connected, data flowing, and teams productive.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
