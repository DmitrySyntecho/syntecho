import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Software Development Company in Los Angeles | Syntecho',
    description: 'Syntecho provides custom software development, AI automation, and digital transformation services for businesses in Los Angeles and Southern California.',
    url: '/locations/los-angeles',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Software Development Company in Los Angeles | Syntecho', '/locations/los-angeles'),
  },
  alternates: { canonical: '/locations/los-angeles' },
  title: 'Software Development Company in Los Angeles | Syntecho',
  description: 'Syntecho provides custom software development, AI automation, and digital transformation services for businesses in Los Angeles and Southern California.',
}

export default function LosAngelesPage() {
  return (
    <>
      <PageHero
        kicker="Los Angeles, California"
        title="Software Development Services in Los Angeles"
        description="Syntecho builds custom software, AI automation, and digital platforms for LA businesses across entertainment, e-commerce, healthcare, and technology."
        bullets={[
          'Custom software and AI automation for LA businesses',
          'Remote-first team with direct client communication',
          'Sprint-based delivery with weekly progress updates',
          'Full code ownership — no vendor lock-in',
        ]}
        cta={{ label: 'Get a Free Consultation', href: '/contact' }}
        secondary={{ label: 'Our Services', href: '/' }}
        scene="locations"
        asideBelow={
          <dl className="hidden grid-cols-2 gap-3 lg:grid">
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '99%', label: 'Client Retention' },
              { value: '4-8mo', label: 'Avg. Time to Launch' },
              { value: '24/7', label: 'Support Available' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1 rounded-[16px] p-5" style={{ boxShadow: '0 0 0 1px var(--rd-line-dark) inset' }}>
                <dt className="order-2 text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  {s.label}
                </dt>
                <dd className="order-1 text-[28px] font-medium leading-none tracking-[-0.03em] text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Section tone="white" kicker="What We Build" title="Services for Los Angeles Businesses">
        <FeatureGrid
          items={[
            { title: 'Custom Software Development', href: '/', description: 'Bespoke web apps, SaaS platforms, and internal tools built for your exact workflows.' },
            { title: 'AI Automation', href: '/services/ai-automation-services', description: 'Intelligent process automation, document extraction, and AI-powered workflows.' },
            { title: 'ERP Implementation', href: '/erp-software-development', description: 'Odoo and custom ERP systems to unify operations, inventory, and finance.' },
            { title: 'Web Development', href: '/web-development', description: 'Scalable web applications and digital platforms built with modern frameworks.' },
            { title: 'API Integration', href: '/services/api-integration-services', description: 'Connect your CRM, billing, and ops tools into one synchronized system.' },
            { title: 'IT Consulting', href: '/it-consulting', description: 'Strategic technology guidance for architecture, vendor selection, and digital transformation.' },
          ]}
        />
      </Section>

      <CtaBand
        title="Working with Los Angeles Businesses Remotely"
        text="We operate as a fully remote engineering partner with regular video syncs, transparent project tracking, and direct access to your team. Distance doesn't change the quality of the work."
        action={<CtaLink href="/contact">Start a Conversation</CtaLink>}
      />
    </>
  )
}
