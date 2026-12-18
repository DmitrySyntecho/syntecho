import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/odoo-consulting',
  },
  title: 'Odoo Consulting Services | Syntecho',
  description: 'Syntecho provides Odoo consulting services for ERP implementation, system optimization, module configuration, and strategy for businesses adopting Odoo.',
  keywords: 'odoo consulting, odoo consultant, odoo implementation, odoo erp implementation, odoo erp consulting, odoo services, odoo configuration, odoo optimization',
  openGraph: {
    images: ogImage('Odoo Consulting Services for ERP Implementation | Syntecho', '/services/odoo-consulting'),
    title: 'Odoo Consulting Services for ERP Implementation | Syntecho',
    description: 'Strategic Odoo consulting for implementation, optimization, and business system configuration.',
    type: 'website',
  },
}

const problemsSolved = [
  {
    title: 'Odoo Implementation Complexity',
    description: 'Odoo has hundreds of modules and configuration options. Without a clear strategy, implementation becomes bloated, slow, and expensive.',
  },
  {
    title: 'Poor Module and Workflow Fit',
    description: 'Default Odoo modules don\'t always match your operations. Poor configuration creates friction and low adoption.',
  },
  {
    title: 'Incomplete System Design',
    description: 'Odoo is powerful but needs thoughtful architecture. Data models, workflows, and integrations require strategic planning.',
  },
  {
    title: 'Integration Challenges',
    description: 'Your existing systems (CRM, eCommerce, portals) aren\'t connected to Odoo. Data silos and manual workarounds continue.',
  },
  {
    title: 'Limited Adoption and ROI',
    description: 'Teams resist change or work around Odoo. The system doesn\'t deliver expected efficiency gains.',
  },
  {
    title: 'Optimization Missed',
    description: 'Odoo isn\'t being used to its full potential. You\'re missing visibility, automation, and operational efficiency opportunities.',
  },
]

const consultingServices = [
  {
    title: 'Odoo Implementation Strategy',
    description: 'Strategic planning for Odoo deployments. Phasing, module selection, data migration, and integration roadmap.',
  },
  {
    title: 'Odoo Module Configuration',
    description: 'Proper setup and configuration of Odoo modules to match your business processes. CRM, sales, inventory, accounting, and operations.',
  },
  {
    title: 'Business Process Optimization',
    description: 'Streamline your workflows to align with Odoo. Reduce manual steps, improve efficiency, and increase adoption.',
  },
  {
    title: 'Odoo Data Migration',
    description: 'Strategic planning and execution of data migration from legacy systems. Data cleaning, validation, and verification.',
  },
  {
    title: 'Odoo Reporting and Analytics',
    description: 'Configure Odoo reports, dashboards, and analytics. Real-time visibility into operations, sales, inventory, and finance.',
  },
  {
    title: 'Odoo Customization and Modules',
    description: 'Custom Odoo modules and configurations for unique business requirements. Building on Odoo\'s framework without excessive custom code.',
  },
  {
    title: 'Workflow Automation in Odoo',
    description: 'Configure automated workflows, approvals, and notifications. Reduce manual work and enforce business processes.',
  },
  {
    title: 'System Performance Optimization',
    description: 'Optimize Odoo performance, database design, and infrastructure. Ensure fast response times and scalability.',
  },
]

const benefits = [
  'Strategic Odoo implementation aligned with your business goals',
  'Reduced implementation time and cost through focused planning',
  'Higher user adoption through better fit with workflows',
  'Clean data migration and system transition',
  'Odoo as operational hub connected to your entire tech stack',
  'Better visibility, control, and efficiency across operations',
]

const faqs = [
  {
    question: 'What is Odoo consulting?',
    answer: 'Odoo consulting involves strategic planning and implementation of Odoo ERP systems. This includes assessing your business needs, designing system architecture, configuring modules, planning data migration, integration with other systems, workflow optimization, and training. Good Odoo consulting ensures successful implementation, adoption, and ROI.',
  },
  {
    question: 'When should we hire an Odoo consultant?',
    answer: 'Hire an Odoo consultant when: (1) planning an Odoo implementation, (2) your current Odoo setup isn\'t working well, (3) you need guidance on module selection, (4) you\'re planning to integrate Odoo with other systems, (5) you want to optimize existing Odoo workflows, (6) you need custom modules or specialized configuration.',
  },
  {
    question: 'What\'s the difference between Odoo consulting and Odoo integration?',
    answer: 'Odoo consulting focuses on configuring and optimizing Odoo itself—modules, workflows, data, dashboards, and operations. Odoo integration focuses on connecting Odoo with external systems like CRM, eCommerce, accounting, or portals. These often go together—you optimize Odoo first, then integrate it with other systems.',
  },
  {
    question: 'How long does an Odoo implementation typically take?',
    answer: 'Timeline depends on scope and complexity. Small implementations (single department) might take 2-4 months. Mid-market implementations (multiple modules, integrations) typically take 4-8 months. Large enterprise implementations might take 8-12+ months. We typically phase implementations to deliver value early.',
  },
  {
    question: 'Can we integrate Odoo with systems we already use?',
    answer: 'Absolutely. Odoo integrations are often a key part of consulting engagements. We connect Odoo with CRM, eCommerce platforms, accounting systems, custom applications, and specialized business tools. Odoo becomes your operational hub with everything else feeding clean data into it.',
  },
  {
    question: 'What about training and change management?',
    answer: 'Strong Odoo implementations include training and change management. We help your team understand new processes, provide hands-on training, and support adoption. User adoption is critical to implementation success and ROI realization.',
  },
]

const relatedServices = [
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
  { title: 'Custom Software Development', href: '/services/custom-software-development-services' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'Business Systems Engineering', href: '/services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
]

export default function OdooConsulting() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Odoo Consulting Services',
          description: 'Strategic Odoo ERP implementation and consulting services',
          provider: {
            '@type': 'Organization',
            name: 'Syntecho',
          },
        })}
      </script>
      <main>
        <HeroWithAnimation
          title="Odoo Consulting Services for Successful ERP Implementation"
          description="Strategic Odoo consulting that helps you implement, optimize, and integrate Odoo as your operational hub. From module configuration to system integration, we help you get the ROI you expect from Odoo."
          bullets={[
            'Strategic Odoo implementation planning and roadmap',
            'Module configuration aligned with your operations',
            'Data migration and system transition management',
            'Integration with CRM, eCommerce, and accounting tools',
          ]}
          primaryCTA={{ text: 'Book a Strategy Call', href: '/qualify?type=software-consulting' }}
          animationType="erp"
        />

        <Section tone="white" title="Problems Odoo Consulting Solves">
          <FeatureGrid items={problemsSolved.map((problem) => ({ title: problem.title, description: problem.description }))} />
        </Section>

        <Section
          tone="paper"
          title="Our Odoo Consulting Services"
          lead="Comprehensive Odoo consulting to implement, optimize, and integrate your ERP system."
        >
          <FeatureGrid cols={2} items={consultingServices.map((service) => ({ title: service.title, description: service.description }))} />
        </Section>

        <Section tone="white" title="Benefits of Strategic Odoo Consulting">
          <CheckList items={benefits} />
        </Section>

        <Section tone="dark" title="Our Odoo Consulting Approach">
          <Reveal from="up" stagger={0.1} as="ol" className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { step: 'Business Discovery', desc: 'Deep dive into your operations, current systems, goals, and pain points.' },
              { step: 'Odoo Strategy & Planning', desc: 'Design Odoo implementation roadmap, module selection, and phasing.' },
              { step: 'System Configuration', desc: 'Configure Odoo modules, workflows, and data models to match your business.' },
              { step: 'Data Migration', desc: 'Plan and execute data migration from legacy systems with validation.' },
              { step: 'Integration Design', desc: 'Connect Odoo with CRM, eCommerce, accounting, and custom systems.' },
              { step: 'Training & Support', desc: 'Train teams, manage change, and support adoption and optimization.' },
            ].map((item, i) => (
              <li key={i} data-reveal-item className="flex flex-col gap-4 border-t pt-6" style={{ borderColor: 'var(--rd-line-dark)' }}>
                <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent-soft)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="rd-h3 text-white">{item.step}</h3>
                <p className="rd-body" style={{ color: 'var(--rd-on-dark-2)' }}>
                  {item.desc}
                </p>
              </li>
            ))}
          </Reveal>
        </Section>

        <section className="rd rd-white py-24 md:py-28">
          <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
              <span className="rd-kicker">
                <span className="rd-shard" aria-hidden="true" />
                FAQ
              </span>
              <h2 className="rd-h2">Odoo Consulting FAQs</h2>
            </Reveal>
            <FaqList schema={false} items={faqs.map((faq) => ({ q: faq.question, a: faq.answer }))} />
          </div>
        </section>

        <Section tone="paper" title="Related Services">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service, i) => (
              <Link key={i} href={service.href} className="rd-card rd-card-light group flex items-center justify-between gap-4 p-5">
                <span className="text-[16px] font-medium transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{service.title}</span>
                <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: 'var(--rd-text-3)' }} />
              </Link>
            ))}
          </div>
        </Section>

        <CtaBand
          title="Ready for Strategic Odoo Consulting?"
          text="Let's discuss your Odoo implementation, optimization, or integration strategy."
          action={<CtaLink href="/qualify?type=software-consulting">Book Your Strategy Call</CtaLink>}
        />
      </main>
    </>
  )
}
