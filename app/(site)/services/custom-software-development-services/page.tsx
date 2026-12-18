import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { EstimatorTeaser } from '@/components/estimator/estimator-teaser'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/custom-software-development-services',
  },
  title: 'Custom Software Development Services | Syntecho',
  description: 'Custom software development for companies outgrowing off-the-shelf tools. We build operational systems, internal tools, and platforms built around your business.',
  keywords: 'custom software development, custom software development services, custom software development company, bespoke software development, enterprise software development, business software development, custom business software, software development services',
  openGraph: {
    images: ogImage('Custom Software Development Services for Enterprise Growth | Syntecho', '/services/custom-software-development-services'),
    title: 'Custom Software Development Services for Enterprise Growth | Syntecho',
    description: 'Build strategic custom software systems that give you competitive advantage. From operational platforms to specialized business systems.',
    type: 'website',
  },
}

const problemsSolved = [
  {
    title: 'Off-the-Shelf Tools Don\'t Fit Your Operations',
    description: 'Generic platforms force compromises. You either bend your business to fit the software or accept manual workarounds.',
  },
  {
    title: 'Fragmented System Architecture',
    description: 'Your tech stack is a collection of disconnected tools. Data silos, manual handoffs, and no unified operational visibility.',
  },
  {
    title: 'Data and Workflow Chaos',
    description: 'Information lives in multiple systems with inconsistent versions. Teams work around disconnects with spreadsheets and email.',
  },
  {
    title: 'Scaling Hits a Ceiling',
    description: 'Manual processes break as you grow. Generic platforms become liabilities rather than assets.',
  },
  {
    title: 'Competitive Disadvantage',
    description: 'Competitors running on optimized custom systems move faster than you on generic platforms.',
  },
  {
    title: 'Limited Visibility and Control',
    description: 'You lack unified dashboards, operational control, and real-time visibility into what\'s happening across your business.',
  },
]

const softwareTypes = [
  {
    title: 'Operational Platform Architecture',
    description: 'Strategic custom software systems that serve as your operational hub. Multiple teams, connected workflows, unified data model.',
  },
  {
    title: 'Enterprise Workflow Systems',
    description: 'Complex software managing multiple departments, workflows, approvals, and integrations across your entire organization.',
  },
  {
    title: 'Multi-Tenant Business Applications',
    description: 'Scalable platforms serving your internal teams, customers, vendors, and partners. Security, role management, and customization built in.',
  },
  {
    title: 'Data Management Platforms',
    description: 'Systems for data ingestion, transformation, storage, and reporting. Real-time synchronization and unified data access.',
  },
  {
    title: 'Executive and Operational Dashboards',
    description: 'Strategic reporting and analytics platforms pulling from multiple systems. KPI tracking, forecasting, and real-time business intelligence.',
  },
  {
    title: 'API and Integration Platforms',
    description: 'Middleware solutions connecting your entire technology stack. APIs, webhooks, and real-time data synchronization.',
  },
  {
    title: 'Automation and Workflow Engines',
    description: 'Systems that automate complex business processes. Rules engines, AI-driven workflows, and event-driven architecture.',
  },
  {
    title: 'Industry-Specific Solutions',
    description: 'Custom software engineered for your specific industry, compliance requirements, and operational model.',
  },
]

const benefits = [
  'Software engineered around your exact business model—not forced into generic boxes',
  'Competitive advantage through technology only you control',
  'Full ownership of code and data—no vendor lock-in or licensing constraints',
  'Systems that scale with your growth without expensive replacements',
  'Unified operational visibility and control across all systems',
  'Seamless integration with your existing technology stack',
]

const faqs = [
  {
    question: 'What is custom software development?',
    answer: 'Custom software development involves designing and building strategic software systems specifically engineered for your business model, operations, and growth trajectory. Unlike off-the-shelf platforms, custom software is built around your exact workflows, your unique value proposition, your data model, and your competitive needs. This delivers operational excellence, scalability, and sustainable competitive advantage.',
  },
  {
    question: 'What\'s the difference between custom software development and custom application development?',
    answer: 'Custom applications typically address specific workflows or user groups—like a portal or approval system. Custom software development is broader strategic work—building foundational operational systems, platforms, or architectural redesigns. Custom software often powers multiple applications and serves as your technology foundation.',
  },
  {
    question: 'When should we invest in custom software instead of using off-the-shelf?',
    answer: 'Consider custom software when: (1) your operations are unique or specialized, (2) generic platforms force expensive compromises, (3) you\'re experiencing growth that outpaces platform capabilities, (4) competitive advantage depends on operational technology, (5) you have complex integration and data needs. See our Custom Software vs. SaaS comparison for detailed analysis.',
  },
  {
    question: 'How long does custom software development take?',
    answer: 'Timeline depends on scope and complexity. Strategic software might take 6-18 months for enterprise systems. We typically build in phases—core MVP in 3-6 months, then expanded features based on real usage. You get operational value quickly while we build long-term capabilities.',
  },
  {
    question: 'What about the cost of custom software?',
    answer: 'Custom software is an investment, not an expense. Initial build costs are higher than licensing generic tools, but you avoid ongoing per-seat fees, licensing costs, and the hidden costs of workarounds and manual processes. Most clients see ROI within 12–24 months through operational efficiency, reduced manual work, and improved visibility. Check our detailed cost breakdown for more information.',
  },
  {
    question: 'Can custom software integrate with our existing platforms?',
    answer: 'Absolutely. Custom software should be the centerpiece of your technology ecosystem, not isolated. We build with deep integration into Salesforce, NetSuite, Odoo, QuickBooks, custom systems, and industry-specific platforms. Your new software coordinates and optimizes across your entire stack.',
  },
]

const relatedServices = [
  { title: 'Sales Automation System', href: '/solutions/sales-automation-system' },
  { title: 'Operations Management System', href: '/solutions/operations-management-system' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

export default function CustomSoftwareDevelopment() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Custom Software Development Services',
          description: 'Strategic custom software development for enterprise growth and competitive advantage',
          provider: {
            '@type': 'Organization',
            name: 'Syntecho',
          },
        })}
      </script>

      <main>
        <HeroWithAnimation
          title="Custom Software Development Services for Enterprise Growth"
          description="Strategic custom software systems engineered around your business model, operations, and competitive needs. Build the technology foundation that powers your growth."
          bullets={[
            'Software designed around your exact business processes',
            'Scalable architecture that grows with your organization',
            'Full-stack development from database to user interface',
            'Ongoing support, maintenance, and iterative improvements',
          ]}
          primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
          animationType="code"
        />

        <Section tone="white" title="Problems We Solve with Custom Software">
          <FeatureGrid items={problemsSolved.map((problem) => ({ title: problem.title, description: problem.description }))} />
        </Section>

        <Section
          tone="paper"
          title="Types of Custom Software We Build"
          lead="From operational platforms to specialized business systems, we engineer software for every layer of your technology stack."
        >
          <FeatureGrid cols={2} items={softwareTypes.map((type) => ({ title: type.title, description: type.description }))} />
        </Section>

        <Section tone="white" title="Benefits of Strategic Custom Software">
          <CheckList items={benefits} />
        </Section>

        <Section tone="dark" title="Our Custom Software Development Approach">
          <Reveal from="up" stagger={0.1} as="ol" className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { step: 'Strategy & Discovery', desc: 'Deep dive into your business model, growth plans, competitive landscape, and technology needs.' },
              { step: 'Architecture Design', desc: 'Design systems architecture, data models, integration patterns, and scalability strategy.' },
              { step: 'MVP & Phasing', desc: 'Build focused MVP to deliver value quickly, then expand features based on real usage.' },
              { step: 'Development & Testing', desc: 'Engineer production-grade software with rigorous testing, security, and quality assurance.' },
              { step: 'Integration & Deployment', desc: 'Connect your new software into existing systems and deploy to production with support.' },
              { step: 'Evolution & Optimization', desc: 'Monitor performance, gather feedback, and iterate based on business impact and user needs.' },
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
              <h2 className="rd-h2">Custom Software Development FAQs</h2>
            </Reveal>
            <FaqList schema={false} items={faqs.map((faq) => ({ q: faq.question, a: faq.answer }))} />
          </div>
        </section>

        <Section tone="paper" title="Related Services">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((service, i) => (
              <Link key={i} href={service.href} className="rd-card rd-card-light group flex items-center justify-between gap-4 p-5">
                <span className="text-[16px] font-medium transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{service.title}</span>
                <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: 'var(--rd-text-3)' }} />
              </Link>
            ))}
          </div>
          <div className="max-w-[896px]">
            <EstimatorTeaser
              variant="compact"
              headline="Get Your Project Estimate"
            />
          </div>
        </Section>

        <CtaBand
          title="Ready to Build Your Custom Software?"
          text="Let's discuss your vision, growth plans, and how custom software can power your competitive advantage."
          action={<CtaLink href="/qualify?type=software-consulting">Book Your Strategy Call</CtaLink>}
        />
      </main>
    </>
  )
}
