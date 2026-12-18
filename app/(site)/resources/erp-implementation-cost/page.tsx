import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'ERP Implementation Cost Guide | ERP Pricing | Syntecho',
    description: 'ERP implementation cost breakdown. Understand pricing for Odoo, NetSuite, and custom ERP systems. See ROI potential and budget planning guide.',
    url: '/resources/erp-implementation-cost',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('ERP Implementation Cost Guide | ERP Pricing | Syntecho', '/resources/erp-implementation-cost'),
  },
  alternates: {
    canonical: '/resources/erp-implementation-cost',
  },
  title: 'ERP Implementation Cost Guide | ERP Pricing | Syntecho',
  description: 'ERP implementation cost breakdown. Understand pricing for Odoo, NetSuite, and custom ERP systems. See ROI potential and budget planning guide.',
  keywords: 'erp implementation cost, erp pricing, erp cost calculator, odoo implementation cost, erp system cost, enterprise resource planning cost',
}

const darkLink = 'text-white underline decoration-[color:var(--rd-accent-soft)] underline-offset-4 transition-colors hover:text-[color:var(--rd-accent-soft)]'
const lightLink = 'underline underline-offset-4 transition-colors hover:text-[color:var(--rd-accent)]'

const ranges = [
  { title: 'Small Implementation', range: '$50K - $150K', timeline: '2-4 months', desc: 'Single department, basic customization' },
  { title: 'Mid-Market Implementation', range: '$150K - $500K', timeline: '4-9 months', desc: 'Multiple departments, integrations' },
  { title: 'Enterprise Implementation', range: '$500K - $2M+', timeline: '9-18 months', desc: 'Complex workflows, multi-location, custom development' },
]

const factors = [
  { title: 'System Selection', description: 'Odoo, NetSuite, SAP, or custom — each has different licensing and implementation costs.' },
  { title: 'Business Complexity', description: 'Number of modules, departments, locations, and custom workflows drives implementation scope.' },
  {
    title: 'Integration Scope',
    description: (
      <>
        <Link href="/services/api-integration-services" className={lightLink} style={{ color: 'var(--rd-accent)' }}>Connecting to existing systems</Link> (CRM, accounting, portals) adds development and testing effort.
      </>
    ),
  },
  { title: 'Data Migration', description: 'Volume and quality of historical data, legacy system complexity, and data cleanup requirements.' },
  { title: 'Team & Training', description: 'Consulting, development hours, project management, and end-user training costs.' },
  { title: 'Go-Live Support', description: 'Stabilization period, UAT support, and post-launch optimization and fine-tuning.' },
]

const related = [
  { title: 'ERP Implementation Services', href: '/services/erp-implementation-services', description: 'End-to-end ERP implementation including configuration, data migration, and go-live support.' },
  { title: 'ERP Consulting Services', href: '/services/erp-consulting-services', description: 'System selection, readiness assessment, and implementation strategy for ERP projects.' },
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services', description: 'Connect Odoo ERP to your existing business tools, portals, and third-party systems.' },
  { title: 'Operations Management System', href: '/solutions/operations-management-system', description: 'Custom operations platform as a lighter alternative or complement to full ERP implementation.' },
  { title: 'ERP System Implementation', href: '/solutions/erp-system-implementation', description: 'Structured implementation solution designed for mid-market businesses.' },
  { title: 'Odoo vs. NetSuite', href: '/comparisons/odoo-vs-netsuite', description: 'Compare the two most popular mid-market ERP platforms side by side.' },
]

export default function ERPImplementationCost() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title="ERP Implementation Cost Guide"
        description={
          <>
            Understand <Link href="/services/erp-implementation-services" className={darkLink}>ERP implementation</Link> costs, from Odoo to{' '}
            <Link href="/services/custom-software-development-services" className={darkLink}>fully custom systems</Link>. Budget planning, ROI analysis, and cost breakdown by implementation phase.
          </>
        }
        cta={{ label: 'Talk to Our ERP Experts', href: '/contact' }}
        secondary={{ label: 'Explore ERP Consulting', href: '/services/erp-consulting-services' }}
      />

      <Section tone="white" kicker="Pricing" title="ERP Implementation Cost Ranges">
        <div className="grid gap-4 md:grid-cols-3">
          {ranges.map((item, i) => (
            <Reveal key={item.title} from="up" delay={i * 0.08}>
              <div className="rd-card rd-card-light flex h-full flex-col gap-3 p-6">
                <h3 className="rd-h3">{item.title}</h3>
                <p className="text-[28px] font-medium leading-tight tracking-[-0.02em]" style={{ color: 'var(--rd-accent)' }}>
                  {item.range}
                </p>
                <p className="font-mono text-[13px]" style={{ color: 'var(--rd-text-2)' }}>{item.timeline}</p>
                <p className="rd-body mt-auto border-t pt-4" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-3)' }}>
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper" kicker="Cost drivers" title="What Affects ERP Implementation Cost?">
        <FeatureGrid items={factors} />
      </Section>

      <Section tone="white" kicker="Related" title="Related Services, Solutions & Resources">
        <FeatureGrid items={related} />
      </Section>

      <CtaBand
        title="Need Help Planning Your ERP Project?"
        text={
          <>
            Get a free assessment to understand your ERP needs and budget.
            <span className="mt-4 block text-[15px]" style={{ color: 'var(--rd-on-dark-3)' }}>
              Syntecho is a <Link href="/" className={darkLink}>custom software development company</Link> with expertise in ERP selection, implementation, integration, and building custom alternatives when ERP isn&apos;t the right fit.
            </span>
          </>
        }
        action={<CtaLink href="/qualify">Get Free ERP Assessment</CtaLink>}
      />
    </main>
  )
}
