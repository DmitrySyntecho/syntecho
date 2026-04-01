import Link from 'next/link'
import type { Metadata } from 'next'
import { Plug, ArrowRight, Layers, Zap, TrendingUp, Shield, CheckCircle2, AlertCircle, BarChart3, Clock, Users, Workflow, Database, Code } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services/odoo-integration-services/',
  },
  title: 'Odoo Integration Services | ERP, CRM, Finance & Ecommerce | Syntecho',
  description: 'Syntecho provides Odoo integration services for businesses that need Odoo connected with CRM, finance, eCommerce, portals, reporting, and custom operational workflows.',
  keywords: 'odoo integration services, odoo integration, odoo integrations, odoo integrator, odoo api integration, connect odoo, odoo erp integration, odoo integration consultants',
  openGraph: {
    title: 'Odoo Integration Services for Connected Operations | Syntecho',
    description: 'Connect Odoo with your entire tech stack. CRM, finance, eCommerce, portals, and reporting integrated seamlessly.',
    type: 'website',
  },
}

const problemsSolved = [
  {
    icon: AlertCircle,
    title: 'Odoo Exists in a Data Silo',
    description: 'Odoo doesn\'t connect to CRM, eCommerce, accounting, or other systems. Data exists in multiple places with inconsistent versions.',
  },
  {
    icon: Users,
    title: 'Manual Data Entry and Exports',
    description: 'Teams export data from one system and re-enter into another. This is slow, error-prone, and creates operational friction.',
  },
  {
    icon: Database,
    title: 'Disconnected Workflows',
    description: 'Processes span multiple systems but don\'t talk to each other. Approvals, notifications, and status updates happen manually.',
  },
  {
    icon: Clock,
    title: 'Limited Reporting Visibility',
    description: 'Reporting requires pulling data from multiple systems. Dashboards are fragmented and information is often stale.',
  },
  {
    icon: TrendingUp,
    title: 'Scaling Complexity',
    description: 'As you grow, disconnected systems create exponential complexity. Integration debt becomes a major operational problem.',
  },
  {
    icon: BarChart3,
    title: 'Missed Automation Opportunities',
    description: 'Workflows could be automated across systems but aren\'t. Manual workarounds persist despite having the capability.',
  },
]

const integrationTypes = [
  {
    icon: Workflow,
    title: 'Odoo and CRM Integration',
    description: 'Connect Odoo with Salesforce, HubSpot, or Pipedrive. Leads flow into orders, customer data stays consistent, sales and ops align.',
  },
  {
    icon: CheckCircle2,
    title: 'Odoo and Finance Integration',
    description: 'Sync Odoo with QuickBooks, Xero, or accounting systems. Invoices, expenses, and reconciliation flow automatically.',
  },
  {
    icon: Users,
    title: 'Odoo and eCommerce Integration',
    description: 'Connect Odoo to Shopify, WooCommerce, or custom websites. Inventory, orders, and fulfillment synchronize in real-time.',
  },
  {
    icon: Database,
    title: 'Odoo and Portal Integration',
    description: 'Build customer or vendor portals connected to Odoo. Order tracking, invoices, and reporting without logging into Odoo directly.',
  },
  {
    icon: BarChart3,
    title: 'Odoo Reporting and Analytics',
    description: 'Synchronize data from Odoo to data warehouses, analytics platforms, or custom reporting systems.',
  },
  {
    icon: Code,
    title: 'Odoo and Custom System Integration',
    description: 'Build custom integrations connecting Odoo with proprietary systems, legacy platforms, or specialized business tools.',
  },
  {
    icon: Zap,
    title: 'Odoo Workflow Automation',
    description: 'Automate workflows triggered by Odoo data. Approvals, notifications, task creation, and status updates across systems.',
  },
  {
    icon: TrendingUp,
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

      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
                Odoo Integration Services for Connected Business Operations
              </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-xl text-foreground/70 max-w-3xl mb-8 text-balance leading-relaxed">
                We help businesses connect Odoo with CRM, finance, eCommerce, portals, reporting, and custom operational workflows. Transform Odoo into your operational hub with data and workflows that move cleanly across your entire system.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/qualify?type=api-integration-qualification" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="#form" className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all duration-200">
                Discuss Your Integration
              </Link>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  'Connect Odoo with CRM, finance, eCommerce, and portals',
                  'Eliminate manual data entry and exports',
                  'Automate workflows across systems',
                  'Create unified operational dashboards',
                  'Scale integrations as your business grows',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{point}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Problems Solved Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Problems Odoo Integration Solves</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {problemsSolved.map((problem, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/30 transition-colors">
                    <problem.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-3">{problem.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{problem.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Integration Types Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Types of Odoo Integrations We Build</h2>
              <p className="text-lg text-foreground/60 mb-12 max-w-3xl">From CRM and finance connections to eCommerce synchronization and portal integration.</p>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {integrationTypes.map((type, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/30 transition-colors h-full">
                    <type.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-3">{type.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{type.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Benefits of Odoo Integration</h2>
            </FadeIn>

            <div className="space-y-4">
              {benefits.map((benefit, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="flex gap-4 p-4 rounded-lg border border-primary/20 bg-primary/5">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80 text-lg">{benefit}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Our Approach Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Our Odoo Integration Approach</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { step: 'Workflow and Data Assessment', desc: 'Map how data currently flows between systems. Identify manual work, disconnects, and integration opportunities.' },
                { step: 'Integration Architecture Design', desc: 'Design clean integration points between Odoo and your tech stack. Plan APIs, data sync, and automation workflows.' },
                { step: 'Integration Development', desc: 'Build and test integrations. We use Odoo native integration tools, middleware, or custom APIs.' },
                { step: 'Data Synchronization', desc: 'Ensure data stays clean across systems with conflict resolution and error handling built in.' },
                { step: 'Testing and Validation', desc: 'Thoroughly test all integration workflows with real data before production.' },
                { step: 'Production Launch and Support', desc: 'Deploy integrations with monitoring, runbooks, and on-call support.' },
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 border border-primary/30 mb-4">
                      <span className="text-primary font-bold">{i + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{item.step}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Odoo Integration FAQs</h2>
            </FadeIn>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{faq.question}</h3>
                    <p className="text-foreground/70 leading-relaxed">{faq.answer}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Related Services</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedServices.map((service, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <Link href={service.href} className="p-4 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/50 hover:bg-primary/5 transition-all group">
                    <span className="text-foreground/80 group-hover:text-primary transition-colors">{service.title}</span>
                    <ArrowRight className="h-4 w-4 inline ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready for Odoo Integration?</h2>
              <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
                Let's discuss how to connect Odoo with your CRM, finance, eCommerce, and operational systems.
              </p>
              <Link href="/qualify?type=api-integration-qualification" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
                Book Your Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  )
}
