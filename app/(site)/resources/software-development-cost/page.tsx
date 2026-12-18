import type { Metadata } from 'next'
import Link from 'next/link'
import { SoftwareProjectEstimator } from '@/components/estimator/software-project-estimator'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/software-development-cost',
  },
  title: 'Software Development Cost Estimator | Syntecho',
  description: 'Get an instant estimate for your custom software development project. Answer a few questions about scope, timeline, and requirements to see budget and timeline ranges.',
  keywords: [
    'software development cost',
    'software project cost calculator',
    'custom software pricing',
    'web app development cost',
    'SaaS development cost',
    'software development budget',
    'project estimation tool',
  ],
  openGraph: {
    images: ogImage('Free Software Development Cost Estimator | Syntecho', '/resources/software-development-cost'),
    title: 'Free Software Development Cost Estimator | Syntecho',
    description: 'Get an instant budget and timeline estimate for your software project. No obligation, no sales pitch - just helpful numbers.',
    type: 'website',
  },
}

const costFactors = [
  {
    title: 'Project Complexity',
    description: 'Simple CRUD apps vs. complex multi-system integrations. Architecture decisions, data models, and business logic all affect scope.',
  },
  {
    title: 'Team & Users',
    description: 'User count impacts authentication, permissions, performance optimization, and infrastructure requirements.',
  },
  {
    title: 'Integrations',
    description: 'Connecting to CRMs, ERPs, payment processors, or third-party APIs via our API integration services adds development time and ongoing maintenance.',
  },
  {
    title: 'Timeline',
    description: 'Aggressive timelines may require larger teams. Longer timelines allow for more thorough planning and testing.',
  },
  {
    title: 'Features',
    description: 'Authentication, reporting, dashboards, automation, and AI capabilities each add specific development requirements.',
  },
  {
    title: 'Scale & Performance',
    description: 'High-traffic applications need optimized infrastructure, caching, load balancing, and monitoring systems.',
  },
]

const faqs = [
  {
    question: 'How accurate is this estimate?',
    answer: 'This estimator provides a preliminary range based on typical projects with similar characteristics. Actual costs depend on detailed requirements discovered during our discovery phase. Think of this as a starting point for budget planning, not a final quote.',
  },
  {
    question: 'What is included in the estimate?',
    answer: 'Our estimates typically include discovery and planning, UI/UX design, development, testing, deployment, and initial support. Ongoing maintenance, hosting, and third-party service costs are quoted separately.',
  },
  {
    question: 'Why is there such a wide price range?',
    answer: 'Software projects vary significantly based on specific requirements. A "customer portal" could be a simple login page or a full-featured platform with real-time data, integrations, and advanced permissions. The range accounts for this variability.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Smaller projects (MVPs, internal tools) typically take 6-12 weeks. Mid-size applications run 3-6 months. Enterprise systems can take 6-12+ months. We provide more specific timelines after understanding your requirements.',
  },
  {
    question: 'Do you offer fixed-price contracts?',
    answer: 'Yes, after a thorough discovery phase where we document detailed requirements. This protects both parties by ensuring clear scope before committing to a fixed price.',
  },
  {
    question: 'What happens after I get my estimate?',
    answer: 'You can schedule a free strategy call to discuss your project in detail. We will review your requirements, answer questions, and provide a more refined estimate based on your specific needs.',
  },
  {
    question: 'What types of software do you build?',
    answer: 'We build custom software across sales, operations, and AI automation — including sales automation systems, operations management platforms, client portals, business intelligence dashboards, and ERP implementations.',
  },
  {
    question: 'Should I build custom software or use SaaS?',
    answer: 'It depends on your requirements, volume, and growth trajectory. See our Custom Software vs. SaaS comparison for a detailed breakdown of when each approach makes sense.',
  },
]

const darkLink = 'text-white underline decoration-[color:var(--rd-accent-soft)] underline-offset-4 transition-colors hover:text-[color:var(--rd-accent-soft)]'

const tiers = [
  { level: 'Starter', range: '$15K - $40K', timeline: '4-8 weeks', description: 'MVPs, simple internal tools, basic integrations' },
  { level: 'Growth', range: '$40K - $90K', timeline: '8-16 weeks', description: 'Full-featured apps, dashboards, moderate complexity' },
  { level: 'Strategic', range: '$90K - $200K', timeline: '4-6 months', description: 'Complex platforms, multiple integrations, custom workflows' },
  { level: 'Enterprise', range: '$200K - $500K+', timeline: '6-12 months', description: 'Large-scale systems, enterprise architecture, high compliance' },
]

const related = [
  { title: 'Custom Software Development', href: '/services/custom-software-development-services', description: 'Strategic software systems engineered around your business model and growth trajectory.' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services', description: 'Build AI-driven automation into your custom software to reduce manual work at scale.' },
  { title: 'API Integration Services', href: '/services/api-integration-services', description: 'Connect your custom software to existing tools, ERPs, and third-party platforms.' },
  { title: 'Sales Automation System', href: '/solutions/sales-automation-system', description: 'Custom revenue operations platform for pipeline management and deal acceleration.' },
  { title: 'Operations Management System', href: '/solutions/operations-management-system', description: 'Custom platform for order fulfillment, scheduling, and end-to-end operations.' },
  { title: 'Custom Software vs. SaaS', href: '/comparisons/custom-software-vs-saas', description: 'Not sure if custom is the right fit? Compare it to off-the-shelf SaaS products.' },
]

export default function SoftwareDevelopmentCostPage() {
  return (
    <main>
      <PageHero
        kicker="Free Instant Estimate"
        title="How Much Does Custom Software Development Cost?"
        description={
          <>
            Get a personalized estimate for your{' '}
            <Link href="/services/custom-software-development-services" className={darkLink}>custom software project</Link> in under 2 minutes. No sales pitch, no obligation — just helpful numbers to inform your planning.
          </>
        }
        bullets={['Takes 2 minutes', 'Free estimate', 'No obligation']}
      />

      {/* Estimator Section */}
      <section className="rd rd-paper py-16 md:py-20">
        <div className="rd-container">
          <Reveal from="up">
            <div className="mx-auto max-w-3xl rounded-[24px] bg-white p-6 md:p-8" style={{ boxShadow: '0 0 0 1px var(--rd-line), 0 30px 70px -40px rgba(45,22,110,0.35)' }}>
              <SoftwareProjectEstimator mode="embedded" />
            </div>
          </Reveal>
        </div>
      </section>

      <Section
        tone="white"
        kicker="Cost factors"
        title="What Affects Software Development Cost?"
        lead="Understanding these factors helps you plan realistic budgets and timelines for your project."
      >
        <FeatureGrid items={costFactors} />
      </Section>

      <Section
        tone="paper"
        kicker="Investment"
        title="Typical Project Investment Ranges"
        lead="Based on hundreds of projects we have delivered. Your specific needs may vary."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier, i) => (
            <Reveal key={tier.level} from="up" delay={i * 0.08}>
              <div className="rd-card rd-card-light flex h-full flex-col gap-3 p-6">
                <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent)' }}>{tier.level}</span>
                <div className="text-[26px] font-medium leading-tight tracking-[-0.02em]" style={{ color: 'var(--rd-text)' }}>{tier.range}</div>
                <div className="text-[14px]" style={{ color: 'var(--rd-text-2)' }}>{tier.timeline}</div>
                <p className="rd-body mt-auto border-t pt-4" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-3)' }}>{tier.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ Section */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
            <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
              Common questions about software development costs and our estimation process.
            </p>
          </Reveal>
          {/* FAQ JSON-LD is emitted below, so the list does not add its own. */}
          <FaqList items={faqs.map((f) => ({ q: f.question, a: f.answer }))} schema={false} />
        </div>
      </section>

      <Section tone="paper" kicker="Related" title="Related Services, Solutions & Resources">
        <FeatureGrid items={related} />
      </Section>

      <CtaBand
        title="Ready to Discuss Your Project?"
        text="Schedule a free strategy call to get a detailed assessment and refined estimate for your specific requirements."
        action={<CtaLink href="/qualify">Schedule Free Strategy Call</CtaLink>}
      />

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </main>
  )
}
