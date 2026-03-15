import Link from 'next/link'
import type { Metadata } from 'next'
import { Plug, ArrowRight, Database, CreditCard, Users, BarChart3, ShoppingCart, Calculator } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Platform Integrations | ERP, CRM & Business System Integration | Syntheco',
  description: 'Expert integration services for Odoo, NetSuite, Salesforce, HubSpot, Stripe, and QuickBooks. Connect your business systems with custom development and automation.',
  keywords: 'platform integrations, ERP integration, CRM integration, Odoo, NetSuite, Salesforce, HubSpot, Stripe, QuickBooks',
  openGraph: {
    title: 'Platform Integrations | Syntheco',
    description: 'Expert platform integration and customization services',
    type: 'website',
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

export default function IntegrationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.35_0.15_260/0.25),transparent_70%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Plug className="h-4 w-4" /> Platform Integrations
            </span>
          </FadeIn>
          <FadeIn delay={80}>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Connect Your Business Systems
            </h1>
          </FadeIn>
          <FadeIn delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Expert integration services for leading ERP, CRM, and business platforms. 
              We implement, customize, and connect your systems to work as one unified platform.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Platforms Grid */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Platforms We Integrate</h2>
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform, index) => (
              <FadeIn key={platform.name} delay={index * 80}>
                {platform.status === 'available' ? (
                  <Link
                    href={platform.href}
                    className="card-glow group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-8"
                  >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                      <platform.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{platform.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {platform.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {platform.highlights.map((highlight) => (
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
                ) : (
                  <div className="flex h-full flex-col rounded-2xl border border-border/30 bg-card/50 p-8 opacity-75">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-muted/50 ring-1 ring-border/30">
                      <platform.icon className="h-7 w-7 text-muted-foreground" />
                    </div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-bold text-foreground">{platform.title}</h3>
                      <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                        Coming Soon
                      </span>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {platform.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {platform.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-lg border border-border/30 bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Need a platform integration?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Tell us about your systems and integration requirements. We will provide a clear plan and timeline.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
              >
                Discuss Your Integration <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/assessment"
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
