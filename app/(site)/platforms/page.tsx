import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Plug,
  ArrowRight,
  CheckCircle2,
  Database,
  CreditCard,
  Users,
  BarChart3,
  ShoppingCart,
  Calculator,
} from 'lucide-react';
import { FadeIn } from '@/components/fade-in';
import React from 'react';

export const metadata: Metadata = {
  alternates: {
    canonical: '/platforms',
  },
  title: 'Enterprise Platform Integration | Syntecho',
  description:
    'Enterprise integration for Odoo, NetSuite, Salesforce, HubSpot, Stripe, and QuickBooks. We implement, customize, and connect your business platforms.',
  keywords:
    'platform integration, ERP implementation, CRM customization, Odoo, NetSuite, Salesforce, HubSpot, enterprise integration',
  openGraph: {
    title: 'Enterprise Platform Integration | Syntecho',
    description: 'Expert platform implementation and integration for enterprise systems',
    type: 'website',
    url: 'https://syntecho.com/platforms',
  },
};

const platforms = [
  {
    icon: Database,
    name: 'Odoo',
    title: 'Odoo Integration Services',
    description:
      'Full Odoo ERP/CRM implementation, customization, module development, and third-party integrations for businesses standardizing on the Odoo platform.',
    highlights: ['Implementation', 'Custom Modules', 'Third-Party Integration', 'Migration'],
    href: '/integrations/odoo-integration-services',
    status: 'available',
  },
  {
    icon: BarChart3,
    name: 'NetSuite',
    title: 'NetSuite Integration Services',
    description:
      'NetSuite ERP implementation, SuiteScript customization, and integration with your existing business systems and workflows.',
    highlights: ['Implementation', 'SuiteScript', 'Integrations', 'Reporting'],
    href: '/integrations/netsuite-integration-services',
    status: 'coming-soon',
  },
  {
    icon: Users,
    name: 'Salesforce',
    title: 'Salesforce Integration Services',
    description:
      'Salesforce CRM customization, Apex development, Lightning components, and integration with marketing, billing, and operations systems.',
    highlights: ['Customization', 'Apex Development', 'Lightning', 'Integrations'],
    href: '/integrations/salesforce-integration-services',
    status: 'coming-soon',
  },
  {
    icon: Users,
    name: 'HubSpot',
    title: 'HubSpot Integration Services',
    description:
      'HubSpot CRM setup, custom integrations, workflow automation, and data synchronization with your business systems.',
    highlights: ['CRM Setup', 'Workflows', 'Integrations', 'Data Sync'],
    href: '/integrations/hubspot-integration-services',
    status: 'coming-soon',
  },
  {
    icon: CreditCard,
    name: 'Stripe',
    title: 'Stripe Integration Services',
    description:
      'Stripe payment integration, subscription billing, invoicing, and financial workflow automation for your applications.',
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
];

export default function PlatformsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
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
            {/* Left */}
            <div className="flex flex-col gap-5">
              <FadeIn>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                  Platform Integrations
                </span>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                  Connect Your Enterprise Platforms
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  We implement, customize, and integrate Odoo, NetSuite, Salesforce, HubSpot, Stripe, and QuickBooks —
                  so your platforms work as one unified system.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'ERP and CRM implementation with custom configuration',
                    'Third-party API integrations and data synchronization',
                    'Custom modules and workflow automation per platform',
                    'Ongoing support and optimization post-launch',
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
                    Discuss Your Integration <ArrowRight className="h-4 w-4" />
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
            {/* Right: platform highlights */}
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { name: 'Odoo', desc: 'ERP & CRM', available: true },
                { name: 'NetSuite', desc: 'Cloud ERP', available: false },
                { name: 'Salesforce', desc: 'CRM Platform', available: false },
                { name: 'HubSpot', desc: 'Marketing CRM', available: false },
              ].map((p) => (
                <div key={p.name} className="rounded-xl border border-border/50 bg-card/60 p-5 backdrop-blur-sm">
                  <div className="gradient-text-bright text-2xl font-bold">{p.name}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{p.desc}</div>
                  <div className={`mt-2 text-xs font-medium ${p.available ? 'text-green-500' : 'text-amber-500'}`}>
                    {p.available ? '✓ Available' : 'Coming Soon'}
                  </div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Platforms Grid */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platforms.map((platform, i) => {
              const Icon = platform.icon;
              return (
                <FadeIn key={i} delay={i * 50}>
                  {platform.status === 'available' ? (
                    <Link href={platform.href}>
                      <div className="h-full p-8 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all duration-200 group cursor-pointer">
                        <Icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                        <h2 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {platform.name}
                        </h2>
                        <p className="text-foreground/70 mb-6 text-sm leading-relaxed">{platform.description}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {platform.highlights.map((highlight) => (
                            <span key={highlight} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                              {highlight}
                            </span>
                          ))}
                        </div>
                        <div
                          className={`text-xs font-semibold ${platform.status === 'available' ? 'text-green-600' : 'text-amber-600'}`}
                        >
                          {platform.status === 'available' ? '✓ Available' : 'Coming Soon'}
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div>
                      <div className="h-full p-8 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all duration-200 group cursor-pointer">
                        <Icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                        <h2 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {platform.name}
                        </h2>
                        <p className="text-foreground/70 mb-6 text-sm leading-relaxed">{platform.description}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {platform.highlights.map((highlight) => (
                            <span key={highlight} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                              {highlight}
                            </span>
                          ))}
                        </div>
                        <div
                          className={`text-xs font-semibold ${platform.status === 'available' ? 'text-green-600' : 'text-amber-600'}`}
                        >
                          {platform.status === 'available' ? '✓ Available' : 'Coming Soon'}
                        </div>
                      </div>
                    </div>
                  )}
                </FadeIn>
              );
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
                description:
                  'Break down silos between systems. Your platforms communicate automatically, reducing manual work and errors.',
              },
              {
                title: 'Custom Automation',
                description:
                  'Build custom workflows that connect your platforms. Automate processes that would be impossible with standard integrations.',
              },
              {
                title: 'Enterprise Scale',
                description:
                  'Handle complex business logic, data transformations, and conditional routing across all your systems.',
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
            <Link
              href="/tools/ai-readiness-assessment"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all"
            >
              Start Assessment <ArrowRight size={20} className="ml-2" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
