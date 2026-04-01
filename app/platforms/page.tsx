import Link from 'next/link'
import type { Metadata } from 'next'
import { Plug, ArrowRight, Database, CreditCard, Users, BarChart3, ShoppingCart, Calculator } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/platforms',
  },
  title: 'Enterprise Platform Integration | ERP, CRM & Business Systems | Syntecho',
  description: 'Enterprise integration for Odoo, NetSuite, Salesforce, HubSpot, Stripe, and QuickBooks. We implement, customize, and connect your business platforms.',
  keywords: 'platform integration, ERP implementation, CRM customization, Odoo, NetSuite, Salesforce, HubSpot, enterprise integration',
  openGraph: {
    title: 'Enterprise Platform Integration | Syntecho',
    description: 'Expert platform implementation and integration for enterprise systems',
    type: 'website',
    url: 'https://syntecho.com/platforms',
  },
}

const platforms = [
  {
    icon: Database,
    name: 'Odoo',
    title: 'Odoo Integration Services',
    description: 'Full Odoo ERP/CRM implementation, customization, module development, and third-party integrations for businesses standardizing on the Odoo platform.',
    highlights: ['Implementation', 'Custom Modules', 'Third-Party Integration', 'Migration'],
    href: '/integrations/odoo-integration-services',
    status: 'available',
  },
  {
    icon: BarChart3,
    name: 'NetSuite',
    title: 'NetSuite Integration Services',
    description: 'NetSuite ERP implementation, SuiteScript customization, and integration with your existing business systems and workflows.',
    highlights: ['Implementation', 'SuiteScript', 'Integrations', 'Reporting'],
    href: '/integrations/netsuite-integration-services',
    status: 'coming-soon',
  },
  {
    icon: Users,
    name: 'Salesforce',
    title: 'Salesforce Integration Services',
    description: 'Salesforce CRM customization, Apex development, Lightning components, and integration with marketing, billing, and operations systems.',
    highlights: ['Customization', 'Apex Development', 'Lightning', 'Integrations'],
    href: '/integrations/salesforce-integration-services',
    status: 'coming-soon',
  },
  {
    icon: Users,
    name: 'HubSpot',
    title: 'HubSpot Integration Services',
    description: 'HubSpot CRM setup, custom integrations, workflow automation, and data synchronization with your business systems.',
    highlights: ['CRM Setup', 'Workflows', 'Integrations', 'Data Sync'],
    href: '/integrations/hubspot-integration-services',
    status: 'coming-soon',
  },
  {
    icon: CreditCard,
    name: 'Stripe',
    title: 'Stripe Integration Services',
    description: 'Stripe payment integration, subscription billing, invoicing, and financial workflow automation for your applications.',
    highlights: ['Payments', 'Subscriptions', 'Invoicing', 'Webhooks'],
    href: '/integrations/stripe-integration-services',
    status: 'coming-soon',
  },
  {
    icon: Calculator,
    name: 'QuickBooks',
    title: 'QuickBooks Integration Services',
    description: 'QuickBooks Online integration, automated bookkeeping workflows, and financial data synchronization.',
    highlights: ['Integration', 'Automation', 'Data Sync', 'Reporting'],
    href: '/integrations/quickbooks-integration-services',
    status: 'coming-soon',
  },
]

export default function PlatformsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-semibold text-primary mb-6">
              <Plug size={16} />
              Platform Integrations
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Connect Enterprise Platforms
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl mx-auto">
              We implement, customize, and integrate leading ERP, CRM, and business platforms. Your platforms work as one unified system.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Platforms Grid */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platforms.map((platform, i) => {
              const Icon = platform.icon
              return (
                <FadeIn key={i} delay={i * 50}>
                  <Link href={platform.href}>
                    <div className="h-full p-8 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all duration-200 group cursor-pointer">
                      <Icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                      <h2 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {platform.name}
                      </h2>
                      <p className="text-foreground/70 mb-6 text-sm leading-relaxed">
                        {platform.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {platform.highlights.map((highlight) => (
                          <span key={highlight} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                            {highlight}
                          </span>
                        ))}
                      </div>
                      <div className={`text-xs font-semibold ${platform.status === 'available' ? 'text-green-600' : 'text-amber-600'}`}>
                        {platform.status === 'available' ? '✓ Available' : 'Coming Soon'}
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Platform Integration Matters</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Unified Operations',
                description: 'Break down silos between systems. Your platforms communicate automatically, reducing manual work and errors.',
              },
              {
                title: 'Custom Automation',
                description: 'Build custom workflows that connect your platforms. Automate processes that would be impossible with standard integrations.',
              },
              {
                title: 'Enterprise Scale',
                description: 'Handle complex business logic, data transformations, and conditional routing across all your systems.',
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="p-6 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready to Connect Your Platforms?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
              Start with a free assessment. We'll design the integrations and automations your business needs.
            </p>
            <Link href="/tools/ai-readiness-assessment" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all">
              Start Assessment <ArrowRight size={20} className="ml-2" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
