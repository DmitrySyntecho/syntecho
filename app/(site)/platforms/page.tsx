import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowUpRight,
  Database,
  CreditCard,
  Users,
  BarChart3,
  ShoppingCart,
  Calculator,
} from 'lucide-react';
import { PageHero } from '@/components/redesign/kit/page-hero';
import { Section, FeatureGrid, CtaBand, CtaLink, IconTile } from '@/components/redesign/kit/blocks';
import { Reveal } from '@/components/redesign/motion';

import { ogImage } from '@/lib/og'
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
    images: ogImage('Enterprise Platform Integration | Syntecho', '/platforms'),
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
    status: 'coming-soon',
  },
  {
    icon: Users,
    name: 'Salesforce',
    title: 'Salesforce Integration Services',
    description:
      'Salesforce CRM customization, Apex development, Lightning components, and integration with marketing, billing, and operations systems.',
    highlights: ['Customization', 'Apex Development', 'Lightning', 'Integrations'],
    status: 'coming-soon',
  },
  {
    icon: Users,
    name: 'HubSpot',
    title: 'HubSpot Integration Services',
    description:
      'HubSpot CRM setup, custom integrations, workflow automation, and data synchronization with your business systems.',
    highlights: ['CRM Setup', 'Workflows', 'Integrations', 'Data Sync'],
    status: 'coming-soon',
  },
  {
    icon: CreditCard,
    name: 'Stripe',
    title: 'Stripe Integration Services',
    description:
      'Stripe payment integration, subscription billing, invoicing, and financial workflow automation for your applications.',
    highlights: ['Payments', 'Subscriptions', 'Invoicing', 'Webhooks'],
    status: 'coming-soon',
  },
  {
    icon: Calculator,
    name: 'QuickBooks',
    title: 'QuickBooks Integration Services',
    description: 'QuickBooks Online integration, automated bookkeeping workflows, and financial data synchronization.',
    highlights: ['Integration', 'Automation', 'Data Sync', 'Reporting'],
    status: 'coming-soon',
  },
];

const platformIcon: Record<string, string> = {
  Odoo: 'erp',
  NetSuite: 'enterprise',
  Salesforce: 'sales',
  HubSpot: 'marketing',
  Stripe: 'finance',
  QuickBooks: 'accounting',
};

export default function PlatformsPage() {
  return (
    <main>
      <PageHero
        kicker="Platform Integrations"
        title="Connect Your Enterprise Platforms"
        description={
          <>
            We implement, customize, and integrate Odoo, NetSuite, Salesforce, HubSpot, Stripe, and QuickBooks —
            so your platforms work as one unified system.
          </>
        }
        bullets={[
          'ERP and CRM implementation with custom configuration',
          'Third-party API integrations and data synchronization',
          'Custom modules and workflow automation per platform',
          'Ongoing support and optimization post-launch',
        ]}
        cta={{ label: 'Discuss Your Integration', href: '/contact' }}
        secondary={{ label: 'Get an Assessment', href: '/tools/ai-readiness-assessment' }}
        aside={
          <div className="hidden grid-cols-2 gap-4 lg:grid">
            {[
              { name: 'Odoo', desc: 'ERP & CRM', available: true },
              { name: 'NetSuite', desc: 'Cloud ERP', available: false },
              { name: 'Salesforce', desc: 'CRM Platform', available: false },
              { name: 'HubSpot', desc: 'Marketing CRM', available: false },
            ].map((p) => (
              <div key={p.name} className="rd-card rd-card-dark flex flex-col gap-3 p-6">
                <IconTile icon={platformIcon[p.name]} size={48} />
                <div className="text-[26px] font-medium leading-none tracking-[-0.02em] text-white">{p.name}</div>
                <div className="text-[14px]" style={{ color: 'var(--rd-on-dark-2)' }}>
                  {p.desc}
                </div>
                <div className="font-mono text-[12px]" style={{ color: p.available ? 'var(--rd-signal)' : 'var(--rd-on-dark-3)' }}>
                  {p.available ? '✓ Available' : 'Coming Soon'}
                </div>
              </div>
            ))}
          </div>
        }
      />

      {/* Platforms Grid */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform, i) => {
              const available = platform.status === 'available';
              const body = (
                <>
                  <IconTile icon={platformIcon[platform.name]} size={56} />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className={`rd-h3 ${available ? 'transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]' : ''}`}>
                        {platform.name}
                      </h2>
                      {available && <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: 'var(--rd-text-3)' }} />}
                    </div>
                    <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                      {platform.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {platform.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full border px-3 py-1 text-[12px]"
                        style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-2)' }}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto font-mono text-[12px]" style={{ color: available ? 'var(--rd-accent)' : 'var(--rd-text-3)' }}>
                    {available ? '✓ Available' : 'Coming Soon'}
                  </div>
                </>
              );
              const cls = 'rd-card rd-card-light group flex h-full flex-col gap-6 p-6';
              return (
                <Reveal key={i} from={i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'up'} delay={Math.floor(i / 3) * 0.08}>
                  {available ? (
                    <Link href={platform.href!} className={cls}>
                      {body}
                    </Link>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <Section tone="paper" title="Why Platform Integration Matters">
        <FeatureGrid
          items={[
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
          ]}
        />
      </Section>

      {/* CTA */}
      <CtaBand
        title="Ready to Connect Your Platforms?"
        text="Start with a free assessment. We'll design the integrations and automations your business needs."
        action={<CtaLink href="/tools/ai-readiness-assessment">Start Assessment</CtaLink>}
      />
    </main>
  );
}
