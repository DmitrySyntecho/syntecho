import Link from 'next/link'
import type { Metadata } from 'next'
import { Zap, Cog, BarChart3, Brain, Lock } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, IconTile } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Business System Solutions | Syntecho',
    description: 'Enterprise business system solutions from Syntecho: Sales Automation, Operations Management, ERP Implementation, Client Portals, Business Intelligence, and AI Business Automation.',
    url: '/solutions',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Business System Solutions | Syntecho', '/solutions'),
  },
  alternates: {
    canonical: '/solutions',
  },
  title: 'Business System Solutions | Syntecho',
  description: 'Enterprise business system solutions from Syntecho: Sales Automation, Operations Management, ERP Implementation, Client Portals, Business Intelligence, and AI Business Automation.',
}

const solutions = [
  {
    icon: Zap,
    title: 'Sales Automation System',
    description: 'Pipeline automation and revenue operations',
    href: '/solutions/sales-automation-system',
  },
  {
    icon: Cog,
    title: 'Operations Management System',
    description: 'Order fulfillment and logistics workflows',
    href: '/solutions/operations-management-system',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence Dashboard',
    description: 'Financial reporting and data visualization',
    href: '/solutions/business-intelligence-dashboard',
  },
  {
    icon: Brain,
    title: 'AI Business Automation System',
    description: 'Intelligent workflow automation',
    href: '/solutions/ai-business-automation-system',
  },
  {
    icon: Lock,
    title: 'Client Portal System',
    description: 'Customer-facing dashboards and tools',
    href: '/solutions/client-portal-system',
  },
  {
    icon: Cog,
    title: 'ERP System Implementation',
    description: 'Enterprise resource planning systems',
    href: '/solutions/erp-system-implementation',
  },
]

export default function SolutionsPage() {
  return (
    <main>
      <PageHero
        kicker="Solutions"
        title="Business System Solutions Built to Scale"
        description="Enterprise-grade business systems engineered for execution — from AI automation and ERP implementation to client portals and business intelligence."
        bullets={[
          'Pre-scoped solutions with proven architecture and delivery',
          'Customized to your workflows, integrations, and data',
          'From pilot to production in defined sprint cycles',
          'Full code ownership — no vendor lock-in ever',
        ]}
        cta={{ label: 'Discuss Your Project', href: '/contact' }}
        secondary={{ label: 'Get an Assessment', href: '/tools/ai-readiness-assessment' }}
        aside={
          <div className="hidden grid-cols-2 gap-4 lg:grid">
            {solutions.slice(0, 4).map((s) => (
              <Link key={s.title} href={s.href} className="rd-card rd-card-dark group flex flex-col gap-4 p-5">
                <IconTile size={44} title={s.title} text={s.description} />
                <div className="flex flex-col gap-1">
                  <div className="text-[16px] font-medium leading-snug text-white transition-colors duration-500 group-hover:text-[color:var(--rd-accent-soft)]">{s.title}</div>
                  <div className="text-[14px] leading-snug" style={{ color: 'var(--rd-on-dark-3)' }}>{s.description}</div>
                </div>
              </Link>
            ))}
          </div>
        }
      />

      <Section tone="white" title="All Solutions">
        <FeatureGrid items={solutions.map((solution) => ({ title: solution.title, description: solution.description, href: solution.href }))} />
      </Section>
    </main>
  )
}
