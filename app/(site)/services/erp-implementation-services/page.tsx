import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/erp-implementation-services',
  },
  title: 'ERP Implementation Services | Syntecho',
  description: 'End-to-end ERP implementation services for Odoo, NetSuite, SAP, and custom ERP platforms. We handle planning, configuration, data migration, training, and go-live support.',
  keywords: 'erp implementation, erp implementation services, enterprise resource planning implementation, erp deployment, odoo implementation, netsuite implementation',
  openGraph: {
    images: ogImage('ERP Implementation Services | Syntecho', '/services/erp-implementation-services'),
    title: 'ERP Implementation Services | Syntecho',
    description: 'End-to-end ERP implementation for Odoo, NetSuite, SAP, and custom platforms.',
    type: 'website',
  },
}

const phases = [
  {
    step: '01',
    title: 'Discovery & Planning',
    description: 'We audit your current processes, define requirements, map data flows, and design the implementation roadmap. No surprises — just a clear plan before a single line of code is written.',
  },
  {
    step: '02',
    title: 'Configuration & Customization',
    description: 'We configure your ERP platform to match your workflows, build custom modules where needed, and set up integrations with existing tools in your stack.',
  },
  {
    step: '03',
    title: 'Data Migration',
    description: 'We extract, clean, transform, and load your historical data from legacy systems. Validation checks ensure data integrity before anything goes live.',
  },
  {
    step: '04',
    title: 'Training & Change Management',
    description: 'We train your team on the new system and provide documentation, so adoption is smooth and your staff feels confident on day one.',
  },
  {
    step: '05',
    title: 'Go-Live & Stabilization',
    description: 'We manage the cutover with a staged rollout plan, monitor performance in real time, and resolve issues immediately during the critical go-live period.',
  },
  {
    step: '06',
    title: 'Post-Launch Support',
    description: 'We provide managed support, performance tuning, and ongoing optimization after launch. SLA-backed response times keep your ERP running smoothly.',
  },
]

const platforms = [
  { name: 'Odoo', description: 'Open-source ERP with flexible customization for SMBs and mid-market companies.' },
  { name: 'NetSuite', description: 'Cloud ERP for growing mid-market and enterprise businesses.' },
  { name: 'SAP', description: 'Enterprise-grade ERP for complex, large-scale business operations.' },
  { name: 'Custom ERP', description: 'Bespoke systems built from scratch when off-the-shelf platforms don\'t fit.' },
]

const benefits = [
  'Unified operations with a single source of truth across all departments',
  'Automated workflows that eliminate manual data entry and handoffs',
  'Real-time visibility into inventory, finance, and business performance',
  'Scalable foundation that supports company growth without replacement',
  'Reduced operational costs through process automation and efficiency',
  'Full code and data ownership — no vendor dependency or lock-in',
]

const faqs = [
  {
    question: 'How long does an ERP implementation take?',
    answer: 'Timeline depends on complexity. A focused Odoo implementation for a 20–50 person company typically takes 3–5 months. Mid-market implementations with multiple integrations and data migration usually take 5–9 months. We provide a detailed timeline during discovery after mapping your requirements.',
  },
  {
    question: 'What data do you migrate during ERP implementation?',
    answer: 'We migrate the data that matters for operations: customers, vendors, products, inventory, open transactions, historical orders, and financial records. We define the migration scope during discovery and validate all data before go-live.',
  },
  {
    question: 'What ERP platforms do you implement?',
    answer: 'Our primary platforms are Odoo and NetSuite, where we have deep implementation expertise. We also work with SAP and custom-built ERP systems. During discovery, we help you evaluate whether your current platform is right or if a migration makes sense.',
  },
  {
    question: 'Will our team need training?',
    answer: 'Yes, and we include training in every implementation. We design role-based training sessions, create documentation for your specific workflows, and provide a hypercare period after go-live so your team feels confident using the system.',
  },
  {
    question: 'What happens if something breaks after go-live?',
    answer: 'We include a stabilization period after every go-live with heightened support coverage. After stabilization, we offer managed support plans with SLA-backed response times. You\'re never left to figure it out alone.',
  },
]

export default function ERPImplementationServices() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'ERP Implementation Services',
          description: 'End-to-end ERP implementation services to deploy, integrate, and scale business management systems.',
          provider: { '@type': 'Organization', name: 'Syntecho' },
        })}
      </script>

      <HeroWithAnimation
        title="ERP Implementation Services for Business-Ready Systems"
        description="Syntecho delivers end-to-end ERP implementation for Odoo, NetSuite, SAP, and custom platforms — from discovery and data migration through go-live and ongoing support."
        bullets={[
          'Full Odoo and NetSuite implementation with custom configuration',
          'Data migration from legacy systems with zero data loss',
          'Staff training and change management included in every project',
          'Post-launch support with SLA-backed response times',
        ]}
        primaryCTA={{ text: 'Start Your ERP Project', href: '/contact' }}
        animationType="erp"
      />

      {/* Implementation Phases */}
      <Section
        tone="dark"
        kicker="Our Process"
        title="How We Implement Your ERP"
        lead="A structured six-phase approach that eliminates guesswork and keeps your project on time, on budget, and on scope."
      >
        <Reveal from="up" stagger={0.08} as="ol" className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase) => (
            <li key={phase.title} data-reveal-item className="flex flex-col gap-4 border-t pt-6" style={{ borderColor: 'var(--rd-line-dark)' }}>
              <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent-soft)' }}>
                {phase.step}
              </span>
              <h3 className="rd-h3 text-white">{phase.title}</h3>
              <p className="rd-body" style={{ color: 'var(--rd-on-dark-2)' }}>
                {phase.description}
              </p>
            </li>
          ))}
        </Reveal>
      </Section>

      {/* Platforms */}
      <Section tone="white" kicker="Platforms" title="ERP Platforms We Implement">
        <FeatureGrid cols={4} items={platforms.map((p) => ({ title: p.name, description: p.description }))} />
      </Section>

      {/* Benefits */}
      <Section tone="paper" kicker="Outcomes" title="What a Successful ERP Implementation Delivers">
        <CheckList items={benefits} />
      </Section>

      {/* FAQ */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqs.map((faq) => ({ q: faq.question, a: faq.answer }))} />
        </div>
      </section>

      {/* Related */}
      <Section tone="paper" kicker="Related Services" title="More ERP & Integration Services">
        <FeatureGrid
          items={[
            { title: 'ERP Consulting Services', href: '/services/erp-consulting-services' },
            { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
            { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
            { title: 'ERP Software Development', href: '/erp-software-development' },
            { title: 'API Integration Services', href: '/services/api-integration-services' },
            { title: 'Custom Software Development', href: '/services/custom-software-development-services' },
          ]}
        />
      </Section>

      {/* CTA */}
      <CtaBand
        title="Ready to Implement Your ERP?"
        text={<>Every implementation starts with a free discovery session. We&apos;ll scope the project, identify risks, and give you a clear timeline and cost estimate.</>}
        action={<CtaLink href="/contact">Start Your ERP Project</CtaLink>}
        secondary={{ label: 'Explore ERP Consulting', href: '/services/erp-consulting-services' }}
      />
    </>
  )
}
