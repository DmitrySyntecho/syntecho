import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'What Is an ERP System? | Syntecho',
    description: 'Understand what ERP systems are, how they work, and why businesses use them. Compare ERP, CRM, and accounting software.',
    url: '/resources/what-is-erp-system',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('What Is an ERP System? | Syntecho', '/resources/what-is-erp-system'),
  },
  alternates: {
    canonical: '/resources/what-is-erp-system',
  },
  title: 'What Is an ERP System? | Syntecho',
  description: 'Understand what ERP systems are, how they work, and why businesses use them. Compare ERP, CRM, and accounting software.',
  keywords: 'what is erp, erp system, enterprise resource planning, erp definition, erp software, erp system definition',
}

const darkLink = 'text-white underline decoration-[color:var(--rd-accent-soft)] underline-offset-4 transition-colors hover:text-[color:var(--rd-accent-soft)]'

const modules = [
  { title: 'Finance & Accounting', description: 'General ledger, accounts payable/receivable, budgeting, and financial reporting.' },
  { title: 'Inventory & Procurement', description: 'Stock management, purchase orders, supplier tracking, and warehouse operations.' },
  { title: 'Sales & Order Management', description: 'Quote generation, order processing, fulfillment tracking, and revenue recognition.' },
  { title: 'Operations & Manufacturing', description: 'Production planning, job costing, resource scheduling, and quality control.' },
]

const rows = [
  { aspect: 'Data Integration', erp: 'Unified database', individual: 'Multiple disconnected systems' },
  { aspect: 'Reporting', erp: 'Unified reporting across all functions', individual: 'Data reconciliation needed' },
  { aspect: 'Implementation', erp: 'More complex upfront', individual: 'Faster initial setup' },
  { aspect: 'Customization', erp: 'More flexibility in custom builds', individual: 'Limited integration options' },
]

const related = [
  { title: 'ERP Implementation Services', href: '/services/erp-implementation-services', description: 'Full-cycle ERP implementation including configuration, data migration, training, and go-live.' },
  { title: 'ERP Consulting Services', href: '/services/erp-consulting-services', description: 'ERP selection, readiness assessment, and strategic planning before implementation begins.' },
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services', description: 'Extend and connect your Odoo ERP to portals, tools, and third-party platforms.' },
  { title: 'ERP System Implementation Solution', href: '/solutions/erp-system-implementation', description: 'Structured ERP implementation package designed for mid-market businesses.' },
  { title: 'ERP Implementation Cost Guide', href: '/resources/erp-implementation-cost', description: 'Understand ERP pricing from $50K to $2M+ and what drives implementation cost.' },
  { title: 'Odoo vs. NetSuite Comparison', href: '/comparisons/odoo-vs-netsuite', description: 'Compare the two most popular mid-market ERP systems side by side.' },
]

export default function WhatIsERPSystem() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title="What is an ERP System?"
        description={
          <>
            An ERP (Enterprise Resource Planning) system is unified business software that connects finance, operations, sales, inventory, and HR in one platform. It eliminates data silos and enables real-time decision-making. For businesses not ready for full ERP, a{' '}
            <Link href="/solutions/operations-management-system" className={darkLink}>custom operations management system</Link> can deliver similar visibility with less complexity.
          </>
        }
        cta={{ label: 'Explore ERP Implementation', href: '/services/erp-implementation-services' }}
        secondary={{ label: 'ERP Consulting', href: '/services/erp-consulting-services' }}
      />

      <Section tone="white" kicker="Modules" title="Core ERP Modules">
        <FeatureGrid items={modules} cols={2} />
      </Section>

      <Section tone="paper" kicker="Comparison" title="ERP vs. Individual Systems">
        <Reveal from="up">
          <div className="overflow-x-auto rounded-[20px] bg-white" style={{ boxShadow: '0 0 0 1px var(--rd-line)' }}>
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--rd-line)' }}>
                  <th className="p-5 font-mono text-[13px] font-normal" style={{ color: 'var(--rd-text-3)' }}>Aspect</th>
                  <th className="p-5 font-mono text-[13px] font-normal" style={{ color: 'var(--rd-accent)' }}>ERP System</th>
                  <th className="p-5 font-mono text-[13px] font-normal" style={{ color: 'var(--rd-text-3)' }}>Individual Systems</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.aspect} className="border-b last:border-b-0" style={{ borderColor: 'var(--rd-line)' }}>
                    <td className="p-5 font-medium" style={{ color: 'var(--rd-text)' }}>{row.aspect}</td>
                    <td className="p-5" style={{ color: 'var(--rd-text-2)' }}>{row.erp}</td>
                    <td className="p-5" style={{ color: 'var(--rd-text-2)' }}>{row.individual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      <Section tone="white" kicker="Related" title="ERP Services, Solutions & Resources">
        <FeatureGrid items={related} />
      </Section>

      <CtaBand
        title="Ready to Implement an ERP System?"
        text={
          <>
            Let&apos;s discuss whether an ERP system is right for your business and what implementation looks like.
            <span className="mt-4 block text-[15px]" style={{ color: 'var(--rd-on-dark-3)' }}>
              As a <Link href="/" className={darkLink}>custom software development company</Link>, Syntecho has implemented ERPs and built alternative custom operations management systems for hundreds of businesses.
            </span>
          </>
        }
        action={<CtaLink href="/contact">Talk to ERP Experts</CtaLink>}
      />
    </main>
  )
}
