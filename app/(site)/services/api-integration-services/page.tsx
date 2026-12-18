import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/api-integration-services',
  },
  title: 'API Integration Services | Syntecho',
  description: 'Syntecho provides API integration services that help businesses connect software, automate data flow, reduce manual work, and improve how systems work together across operations.',
  keywords: 'api integration services, api integration company, api integration solutions, business api integration, custom api integration, system integration services, software api integration, enterprise api integration',
  openGraph: {
    images: ogImage('API Integration Services | Syntecho', '/services/api-integration-services'),
    title: 'API Integration Services | Syntecho',
    description: 'Connect your business systems with practical API integration solutions',
    type: 'website',
  },
}

const useCases = [
  {
    title: 'Systems Don\'t Talk Well',
    description: 'CRM, ERP, accounting, and operational tools operate in silos. Manual data export and re-entry creates errors and workflow delays.',
  },
  {
    title: 'Too Much Manual Data Entry',
    description: 'Teams manually enter the same information across multiple systems. This wastes time, introduces errors, and slows operations.',
  },
  {
    title: 'Existing Connectors Are Limited',
    description: 'Standard integrations don\'t handle your specific business rules, edge cases, or workflow nuances.',
  },
  {
    title: 'Reporting Is Fragmented',
    description: 'Your dashboard pulls data from disconnected sources, creating inconsistency and manual reconciliation work.',
  },
  {
    title: 'Processes Slow When Systems Grow',
    description: 'As you add more tools, manual work between systems increases exponentially.',
  },
  {
    title: 'Data Consistency Issues',
    description: 'The same information exists in different forms across systems, making it hard to trust operational data.',
  },
]

const solutionTypes = [
  {
    title: 'ERP to CRM Integrations',
    description: 'Sync customer data, orders, and transactions between your ERP (NetSuite, Odoo, SAP) and CRM (Salesforce, HubSpot). Orders flow from CRM to fulfillment automatically.',
  },
  {
    title: 'CRM to Finance System Integrations',
    description: 'Connect CRM data to accounting software (QuickBooks, Xero). Invoices and payments sync automatically; revenue reporting stays consistent.',
  },
  {
    title: 'Portal and Dashboard Integrations',
    description: 'Build customer and vendor portals that connect to backend systems. Portals show real-time data from ERP, CRM, and order systems without manual updates.',
  },
  {
    title: 'Payment and Billing Integrations',
    description: 'Connect payment processors, billing systems, and accounting. Transactions flow from payment to accounting automatically with proper categorization.',
  },
  {
    title: 'Operational Workflow Integrations',
    description: 'API-connected workflows where status changes, approvals, or events in one system trigger actions in another—no manual handoffs.',
  },
  {
    title: 'Reporting and Analytics Integrations',
    description: 'Sync data from multiple systems into data warehouses or BI platforms. Unified reporting without manual data pulls and merges.',
  },
  {
    title: 'Custom Application Integrations',
    description: 'Connect custom apps, legacy systems, and specialized tools. When standard connectors don\'t exist, we build what you need.',
  },
  {
    title: 'Multi-System Business Process Integrations',
    description: 'Complex workflows where data and actions flow across 3+ systems: quote-to-cash, procure-to-pay, order-to-delivery.',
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
    answer: 'API integration connects systems so data flows between them automatically. Automation uses that integration to trigger actions or workflows. For example, API integration connects your CRM to your ERP; automation might trigger an order to be created in the ERP when a quote is closed in the CRM. They work together but serve different purposes.',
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
      <PageHero
        kicker="Integration Solutions"
        title="API Integration Services for Connected Business Systems"
        description="We help businesses connect software, automate data flow, reduce manual work, and improve how systems operate together through practical API integration solutions."
        bullets={[
          'Connect business-critical systems',
          'Reduce manual work and duplicate entry',
          'Improve workflow and data flow',
          'Support ERP, CRM, finance, and operations',
          'Build custom integrations where standard connectors fall short',
        ]}
        cta={{ label: 'Book an Integration Strategy Call', href: '/qualify?type=api-integration-qualification' }}
        secondary={{ label: 'Explore Related Services', href: '/services' }}
        scene="integrations"
      >
        <p className="text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
          Based in{' '}
          <Link href="/west-palm-beach" className="underline underline-offset-4 transition-colors hover:text-white">
            West Palm Beach
          </Link>
          , serving South Florida and beyond.
        </p>
      </PageHero>

      {/* What We Solve Section */}
      <Section
        tone="white"
        kicker="Why API Integration Matters"
        title="API Integration Services That Support Real Operations"
        lead="Many businesses use multiple tools across sales, operations, finance, customer management, reporting, and internal workflows. The problem is when systems don't communicate well, forcing manual work, duplicate entry, errors, and disconnected execution. Syntecho is a practical partner for connected operations."
      >
        <FeatureGrid items={useCases.map((useCase) => ({ title: useCase.title, description: useCase.description }))} />
      </Section>

      {/* What We Include Section */}
      <Section tone="paper" kicker="Our Services" title="What Our API Integration Services Can Include">
        <FeatureGrid
          cols={2}
          items={[
            { title: 'System-to-System Integrations', description: 'Connect ERP to CRM, CRM to finance, portals to backend systems—clean data flow between any two or more platforms.' },
            { title: 'ERP, CRM, and Finance Platform Integrations', description: 'Specialized integrations with NetSuite, Odoo, Salesforce, HubSpot, QuickBooks, Xero, and other critical business systems.' },
            { title: 'Workflow-Triggered API Connections', description: 'API connections that respond to events: when status changes in one system, trigger action in another automatically.' },
            { title: 'Custom Integration Logic', description: 'Business rules, data transformation, conflict resolution, and edge case handling specific to your operations.' },
            { title: 'Data Sync and Transfer Automation', description: 'Continuous or scheduled data synchronization between systems without manual intervention.' },
            { title: 'Internal Tools and Portal Integrations', description: 'Custom portals, dashboards, and internal tools connected to backend systems with real-time data.' },
          ]}
        />
      </Section>

      {/* Solution Types */}
      <Section tone="white" kicker="Integration Solutions" title="Types of API Integration Solutions We Help Build">
        <FeatureGrid cols={4} items={solutionTypes.map((type) => ({ title: type.title, description: type.description }))} />
      </Section>

      {/* Our Approach */}
      <Section tone="dark" kicker="Our Process" title="Our Approach to API Integration Services">
        <Steps
          items={[
            { title: 'Start with process, not just endpoints', description: 'We map your actual workflows first. Integration design follows from how you operate, not the other way around.' },
            { title: 'Define the right data flow', description: 'We identify what data needs to move, when it moves, what transformations are needed, and how to handle conflicts.' },
            { title: 'Account for business rules and edge cases', description: 'Real integrations handle the unusual situations: exceptions, data mismatches, incomplete information. We plan for these.' },
            { title: 'Build for operational reliability', description: 'Integrations must run reliably. We implement error handling, monitoring, and recovery so integrations work even when things go wrong.' },
            { title: 'Design for future growth', description: 'Your integration architecture should support new systems and processes without major redesign.' },
          ]}
        />
      </Section>

      {/* Benefits */}
      <Section tone="white" kicker="Impact" title="Benefits of API Integration Services">
        <CheckList items={benefits} />
      </Section>

      {/* Industries */}
      <Section
        tone="paper"
        kicker="Industry Experience"
        title="Industries That Benefit From API Integration Services"
        lead="Complex workflows and multi-system operations are common across industries. API integration services apply everywhere systems need to work together."
      >
        <Reveal from="up" stagger={0.06} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((industry) => (
            <Link
              key={industry.name}
              href={industry.href}
              data-reveal-item
              className="rd-card rd-card-light group flex items-center justify-between gap-3 px-5 py-4 text-[16px] font-medium"
            >
              <span className="transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{industry.name}</span>
              <ArrowUpRight className="h-4 w-4 flex-none" style={{ color: 'var(--rd-text-3)' }} />
            </Link>
          ))}
        </Reveal>
      </Section>

      {/* FAQ */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Questions?
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqs.map((faq) => ({ q: faq.question, a: faq.answer }))} />
        </div>
      </section>

      {/* Related Services */}
      <Section tone="paper" kicker="Related Services" title="Explore Our Complete Service Portfolio">
        <FeatureGrid items={relatedServices.map((service) => ({ title: service.title, description: 'Learn more about this service', href: service.href }))} />
      </Section>

      {/* Final CTA */}
      <CtaBand
        title="Need Your Systems to Work Together More Effectively?"
        text={
          <>
            Disconnected workflows, multiple tools, and manual data transfer drain team productivity. Let&apos;s define and build the right integration solution for your business.
            <span className="mt-6 block text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
              As a{' '}
              <Link href="/" className="underline underline-offset-4 transition-colors hover:text-white">
                custom software development company
              </Link>
              , Syntecho designs and builds API integrations that keep your business systems connected, data flowing, and teams productive.
            </span>
          </>
        }
        action={<CtaLink href="/qualify?type=api-integration-qualification">Book an Integration Strategy Call</CtaLink>}
        secondary={{ label: 'Request an Integration Review', href: '/services' }}
      />
    </>
  )
}
