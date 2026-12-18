import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/odoo-integration-services',
  },
  title: 'Odoo Integration Services | ERP, CRM, Finance & Ecommerce | Syntecho',
  description: 'Syntecho connects Odoo with CRM, finance, eCommerce, portals, reporting, and custom operational workflows for fully integrated business operations.',
  keywords: 'odoo integration services, odoo integration, odoo integrations, odoo integrator, odoo api integration, connect odoo, odoo erp integration, odoo integration consultants',
  openGraph: {
    images: ogImage('Odoo Integration Services for Connected Operations | Syntecho', '/services/odoo-integration-services'),
    title: 'Odoo Integration Services for Connected Operations | Syntecho',
    description: 'Connect Odoo with your entire tech stack. CRM, finance, eCommerce, portals, and reporting integrated seamlessly.',
    type: 'website',
  },
}

const problemsSolved = [
  {
    title: 'Odoo Exists in a Data Silo',
    description: 'Odoo doesn\'t connect to CRM, eCommerce, accounting, or other systems. Data exists in multiple places with inconsistent versions.',
  },
  {
    title: 'Manual Data Entry and Exports',
    description: 'Teams export data from one system and re-enter into another. This is slow, error-prone, and creates operational friction.',
  },
  {
    title: 'Disconnected Workflows',
    description: 'Processes span multiple systems but don\'t talk to each other. Approvals, notifications, and status updates happen manually.',
  },
  {
    title: 'Limited Reporting Visibility',
    description: 'Reporting requires pulling data from multiple systems. Dashboards are fragmented and information is often stale.',
  },
  {
    title: 'Scaling Complexity',
    description: 'As you grow, disconnected systems create exponential complexity. Integration debt becomes a major operational problem.',
  },
  {
    title: 'Missed Automation Opportunities',
    description: 'Workflows could be automated across systems but aren\'t. Manual workarounds persist despite having the capability.',
  },
]

const integrationTypes = [
  {
    title: 'Odoo and CRM Integration',
    description: 'Connect Odoo with Salesforce, HubSpot, or Pipedrive. Leads flow into orders, customer data stays consistent, sales and ops align.',
  },
  {
    title: 'Odoo and Finance Integration',
    description: 'Sync Odoo with QuickBooks, Xero, or accounting systems. Invoices, expenses, and reconciliation flow automatically.',
  },
  {
    title: 'Odoo and eCommerce Integration',
    description: 'Connect Odoo to Shopify, WooCommerce, or custom websites. Inventory, orders, and fulfillment synchronize in real-time.',
  },
  {
    title: 'Odoo and Portal Integration',
    description: 'Build customer or vendor portals connected to Odoo. Order tracking, invoices, and reporting without logging into Odoo directly.',
  },
  {
    title: 'Odoo Reporting and Analytics',
    description: 'Synchronize data from Odoo to data warehouses, analytics platforms, or custom reporting systems.',
  },
  {
    title: 'Odoo and Custom System Integration',
    description: 'Build custom integrations connecting Odoo with proprietary systems, legacy platforms, or specialized business tools.',
  },
  {
    title: 'Odoo Workflow Automation',
    description: 'Automate workflows triggered by Odoo data. Approvals, notifications, task creation, and status updates across systems.',
  },
  {
    title: 'Odoo as Operational Hub',
    description: 'Use Odoo as the system of record for operations, connected to CRM, finance, eCommerce, portals, and reporting dashboards.',
  },
]

const benefits = [
  'Cleaner data flow - Odoo stays synchronized with CRM, finance, eCommerce, and portals without manual work',
  'Reduced operational friction - workflows connect across systems instead of manual data entry',
  'Better reporting and visibility - unified operational dashboards instead of fragmented spreadsheets',
  'Stronger system adoption - teams work in systems that are actually connected and relevant to their role',
  'Faster processes - automation replaces manual workarounds between disconnected tools',
  'Long-term scalability - integrations grow with your business without expensive rebuilds',
]

const faqs = [
  {
    question: 'What are Odoo integration services?',
    answer: 'Odoo integration services help businesses connect Odoo with the other systems they use - CRM, accounting, eCommerce, portals, reporting, and custom tools. Integration ensures data flows cleanly between systems so teams don\'t need to export and re-enter data manually. Integration transforms Odoo into your operational hub.',
  },
  {
    question: 'Can Odoo integrate with systems we already use?',
    answer: 'Yes, that\'s the core value of Odoo integration services. We connect Odoo with Salesforce, HubSpot, Shopify, QuickBooks, Stripe, and custom systems. Odoo becomes the operational hub with everything else feeding clean data into and out of it.',
  },
  {
    question: 'What types of integrations does Syntecho handle?',
    answer: 'We help with Odoo API integrations, CRM and lead flow integration, finance and accounting sync, website and eCommerce integration, portal and workflow integration, reporting and data synchronization, and custom system integrations. We assess your situation and design the most practical integration architecture.',
  },
  {
    question: 'Do we need custom development for Odoo integrations?',
    answer: 'It depends on what you\'re connecting. Many Odoo integrations use native connectors or middleware like Zapier, MuleSoft, or Integromat. Some require custom API development for unique workflows. We assess your situation and recommend the most practical approach.',
  },
  {
    question: 'How do we know if Odoo should be the system of record?',
    answer: 'Odoo works as your operational system of record when it\'s connected to CRM, finance, inventory, and reporting. If your current setup is fragmented with data in multiple places, Odoo as a hub usually makes sense. We help you assess this during discovery.',
  },
  {
    question: 'Can Odoo integration help reduce manual work?',
    answer: 'Yes, that\'s the primary benefit. Integration eliminates manual exports, data re-entry, and workarounds. Workflows automate across systems. Data stays synchronized without human intervention. The result is faster processes, fewer errors, and better visibility.',
  },
]

const relatedServices = [
  { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Custom Software Development', href: '/services/custom-software-development-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
]

export default function OdooIntegrationServices() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Odoo Integration Services',
          description: 'Odoo integration services for ERP, CRM, finance, eCommerce, portals, and custom systems',
          provider: {
            '@type': 'Organization',
            name: 'Syntecho',
          },
        })}
      </script>

      <main>
        <HeroWithAnimation
          title="Odoo Integration Services for Connected Business Operations"
          description="We help businesses connect Odoo with CRM, finance, eCommerce, portals, reporting, and custom operational workflows. Transform Odoo into your operational hub with data and workflows that move cleanly across your entire system."
          bullets={[
            'Odoo integration with CRM, billing, and third-party APIs',
            'Custom module development for unique workflow requirements',
            'Data migration from legacy systems with zero data loss',
            'Ongoing Odoo support, upgrades, and performance tuning',
          ]}
          primaryCTA={{ text: 'Book a Strategy Call', href: '/qualify?type=odoo-integration' }}
          animationType="erp"
        />

        <Section tone="white" title="Problems Odoo Integration Solves">
          <FeatureGrid items={problemsSolved.map((problem) => ({ title: problem.title, description: problem.description }))} />
        </Section>

        <Section
          tone="paper"
          title="Types of Odoo Integrations We Build"
          lead="From CRM and finance connections to eCommerce synchronization and portal integration."
        >
          <FeatureGrid cols={2} items={integrationTypes.map((type) => ({ title: type.title, description: type.description }))} />
        </Section>

        <Section tone="white" title="Benefits of Odoo Integration">
          <CheckList items={benefits} />
        </Section>

        <Section tone="dark" title="Our Odoo Integration Approach">
          <Reveal from="up" stagger={0.1} as="ol" className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { step: 'Workflow and Data Assessment', desc: 'Map how data currently flows between systems. Identify manual work, disconnects, and integration opportunities.' },
              { step: 'Integration Architecture Design', desc: 'Design clean integration points between Odoo and your tech stack. Plan APIs, data sync, and automation workflows.' },
              { step: 'Integration Development', desc: 'Build and test integrations. We use Odoo native integration tools, middleware, or custom APIs.' },
              { step: 'Data Synchronization', desc: 'Ensure data stays clean across systems with conflict resolution and error handling built in.' },
              { step: 'Testing and Validation', desc: 'Thoroughly test all integration workflows with real data before production.' },
              { step: 'Production Launch and Support', desc: 'Deploy integrations with monitoring, runbooks, and on-call support.' },
            ].map((item, i) => (
              <li key={i} data-reveal-item className="flex flex-col gap-4 border-t pt-6" style={{ borderColor: 'var(--rd-line-dark)' }}>
                <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent-soft)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="rd-h3 text-white">{item.step}</h3>
                <p className="rd-body" style={{ color: 'var(--rd-on-dark-2)' }}>
                  {item.desc}
                </p>
              </li>
            ))}
          </Reveal>
        </Section>

        <section className="rd rd-white py-24 md:py-28">
          <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
              <span className="rd-kicker">
                <span className="rd-shard" aria-hidden="true" />
                FAQ
              </span>
              <h2 className="rd-h2">Odoo Integration FAQs</h2>
            </Reveal>
            <FaqList schema={false} items={faqs.map((faq) => ({ q: faq.question, a: faq.answer }))} />
          </div>
        </section>

        <Section tone="paper" title="Related Services">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service, i) => (
              <Link key={i} href={service.href} className="rd-card rd-card-light group flex items-center justify-between gap-4 p-5">
                <span className="text-[16px] font-medium transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{service.title}</span>
                <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: 'var(--rd-text-3)' }} />
              </Link>
            ))}
          </div>
        </Section>

        <CtaBand
          title="Ready for Odoo Integration?"
          text="Let's discuss how to connect Odoo with your CRM, finance, eCommerce, and operational systems."
          action={<CtaLink href="/qualify?type=api-integration-qualification">Book Your Strategy Call</CtaLink>}
        />
      </main>
    </>
  )
}
