import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, Split, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/ai-automation-services',
  },
  title: 'AI Automation Services | Business Workflow Automation | Syntecho',
  description: 'Syntecho provides AI automation services to streamline workflows, reduce manual work, connect systems, and build practical AI-driven operational processes for growing businesses.',
  keywords: 'ai automation services, ai automation company, ai automation agency, business process automation ai, ai workflow automation services, artificial intelligence automation services, ai business automation, ai automation solutions, ai automation consulting',
  openGraph: {
    images: ogImage('AI Automation Services for Smarter Business Workflows | Syntecho', '/services/ai-automation-services'),
    title: 'AI Automation Services for Smarter Business Workflows | Syntecho',
    description: 'Design and implement AI automation systems that reduce manual work, improve speed, connect workflows, and make operations more consistent across teams and systems.',
    type: 'website',
  },
}

const automationTypes = [
  {
    title: 'Lead Intake & Qualification Automation',
    description: 'Automate lead capture, qualification scoring, and routing to the right team member. Reduce manual qualification time and ensure leads are handled consistently and fast.',
  },
  {
    title: 'Sales & Follow-Up Automation',
    description: 'Automate follow-up scheduling, email and SMS sequences, and customer outreach workflows. Improve response times and ensure nothing falls through the cracks.',
  },
  {
    title: 'Communication & Client Workflows',
    description: 'Automate email, SMS, and notification workflows triggered by business events. Connect communication to systems so clients, vendors, and staff get timely, relevant updates.',
  },
  {
    title: 'Document & Form Processing Automation',
    description: 'Automate document intake, extraction, routing, and processing. Replace manual data entry and improve consistency in handling forms and documents.',
  },
  {
    title: 'ERP, CRM & Portal Automation',
    description: 'Automate workflows that span your ERP, CRM, portal, or accounting system. Reduce manual data entry and system hopping. Keep data consistent across platforms.',
  },
  {
    title: 'AI-Assisted Reporting & Decision Support',
    description: 'Build AI-powered dashboards, reports, and alerts that surface insights, flag issues, and support faster decision-making. Turn data into actionable intelligence.',
  },
]

const problems = [
  {
    issue: 'Teams Spend Too Much Time on Repetitive Admin Work',
    description: 'Manual data entry, form processing, email follow-ups, and status updates consume staff hours that could be spent on higher-value work.',
  },
  {
    issue: 'Leads Are Not Handled Fast Enough',
    description: 'Prospects get routed through email chains, spreadsheets, and manual processes. Response time is slow and some leads fall through the cracks.',
  },
  {
    issue: 'Information Gets Stuck Between People or Systems',
    description: 'Critical information doesn\'t flow from one system to another. Different teams manually copy data, creating delays, errors, and inconsistency.',
  },
  {
    issue: 'Processes Depend Too Much on Manual Consistency',
    description: 'Important processes rely on people remembering steps. Results vary based on who handles it. Scaling requires hiring more people, not automation.',
  },
  {
    issue: 'Staff Is Overloaded With Process-Heavy Work',
    description: 'Teams are bottlenecked by workflows that could be streamlined. You want to serve more clients or handle more volume without proportional headcount growth.',
  },
  {
    issue: 'The Business Wants AI, But Needs a Practical Use Case',
    description: 'Leadership sees AI potential but needs grounded projects that solve real operational problems, not experimental pilots with unclear ROI.',
  },
]

const benefits = [
  'Faster execution reducing time to act on leads, approvals, and operational tasks',
  'Less manual work freeing staff from repetitive tasks to focus on higher-value work',
  'More consistent processes ensuring workflows execute the same way every time',
  'Better scalability handling more volume, leads, or customers without proportional cost increase',
  'Better operational leverage applying AI to workflows where it matters most for business results',
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
  { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
  { title: 'ERP Software Development Services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
]

const approach = [
  {
    step: 'Start with the Workflow',
    description: 'Understand the current process, where friction exists, what manual steps happen, and where automation creates the most value.',
  },
  {
    step: 'Focus on Practical Use Cases',
    description: 'Target workflows with clear ROI and business outcomes—speed, consistency, cost savings, or scalability. Skip the experimental AI pilots.',
  },
  {
    step: 'Connect to Your System Stack',
    description: 'Build automation that connects to your ERP, CRM, portal, accounting, or operational systems. Make AI part of your actual workflows.',
  },
  {
    step: 'Build With Control & Visibility',
    description: 'Create dashboards, logs, and alerts so teams understand what the automation is doing and can intervene when needed.',
  },
  {
    step: 'Support Ongoing Expansion',
    description: 'Start with one workflow, prove the model, and systematically expand automation to other areas of the business.',
  },
]

const faqItems = [
  {
    question: 'What are AI automation services?',
    answer: 'AI automation services help businesses design and implement systems that use AI and automation to handle repetitive, manual, or time-consuming workflows. This includes lead qualification, email automation, document processing, ERP integration, and operational workflows. The goal is to reduce manual work, improve consistency, and help teams execute faster.',
  },
  {
    question: 'What kinds of workflows can be automated?',
    answer: 'Repetitive workflows with clear logic are good candidates. Examples include lead routing, follow-up sequences, document intake and processing, approval workflows, communication triggers, and data synchronization between systems. Any workflow that\'s manual, repetitive, or involves system hopping is worth evaluating.',
  },
  {
    question: 'Do AI automation services always require AI?',
    answer: 'Not always. Some workflows benefit from rules-based automation (if this happens, do that). Others benefit from AI-driven logic (scoring, classification, routing). We recommend AI when the workflow has variability, when human judgment is hard to codify, or when you need intelligent routing. For other workflows, simpler automation is more practical.',
  },
  {
    question: 'Can AI automation connect with our existing systems?',
    answer: 'Yes. We design automation that integrates with your ERP, CRM, portal, accounting software, and operational tools. Data flows between systems so automation isn\'t limited to one platform. Integration requires APIs or middleware, which we help design and implement. See our API Integration Services for more details on connecting your systems.',
  },
  {
    question: 'Can AI automation help with lead qualification and follow-up?',
    answer: 'Absolutely. Lead qualification automation can score prospects based on their profile, route them to the right team, and trigger follow-up sequences. This reduces qualification time and ensures leads are handled consistently and fast. Combined with email and SMS automation, you create a complete lead handling workflow.',
  },
  {
    question: 'How do you decide where AI should be used?',
    answer: 'We start by understanding your workflows, pain points, and outcomes that matter. We evaluate workflows based on volume, complexity, current manual effort, and ROI potential. We focus on workflows that have clear business impact—speed, cost savings, consistency, or scalability. We avoid experimental pilots and focus on practical, measurable improvements.',
  },
]

const goodFitExamples = [
  'Businesses with repetitive internal workflows that consume staff time',
  'Teams handling high lead volume or follow-up volume',
  'Companies with process bottlenecks across software systems',
  'Organizations using ERP, CRM, portals, and operational dashboards',
  'Businesses looking for practical AI use cases, not hype',
  'Operations-heavy teams that want to improve execution without adding overhead',
]

export default function AIAutomationServices() {
  return (
    <main>
      <HeroWithAnimation
        title="AI Automation That Actually Replaces Manual Work"
        description="We design AI-powered systems that automate workflows, process data, and support decisions — so your team can focus on what matters most."
        bullets={[
          'Automate repetitive workflows and admin-heavy tasks',
          'AI integrated with your ERP, CRM, and internal systems',
          'Document processing, routing, and approval automation',
          'Practical automation built around real operational needs',
        ]}
        primaryCTA={{ text: 'Book a Strategy Call', href: '/qualify?type=ai-automation' }}
        animationType="ai"
      />

      {/* Section: What AI Automation Actually Does */}
      <Split tone="white" title="What AI Automation Actually Does" scene="ai-automation">
        <p>
          AI is not just chatbots. It can:
        </p>
        <CheckList
          cols={1}
          items={[
            'process incoming data',
            'automate workflows',
            'qualify leads',
            'generate reports',
            'support decision-making',
          ]}
        />
        <p className="border-l-2 pl-4 italic" style={{ borderColor: 'var(--rd-accent)', color: 'var(--rd-text)' }}>
          The real value is not AI — it's automation.
        </p>
      </Split>

      {/* Section: What We Can Include */}
      <Section tone="paper" title="What Our AI Automation Services Can Include">
        <FeatureGrid cols={2} items={automationTypes.map((type) => ({ title: type.title, description: type.description }))} />
      </Section>

      {/* Section: Where AI Automation Creates Impact */}
      <Section tone="white" title="Where AI Automation Creates Impact">
        <CheckList
          items={[
            'Lead qualification and routing',
            'Customer support automation',
            'Workflow automation across departments',
            'Data processing and reporting',
            'Internal operations optimization',
          ]}
        />
      </Section>

      {/* Section: AI Automation Cost */}
      <Section tone="dark" title="AI Automation Cost" lead="Typical range:">
        <div className="flex flex-col gap-8">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { label: 'Basic automation', range: '$10,000 – $30,000' },
              { label: 'Integrated systems', range: '$30,000 – $100,000+' },
            ].map((tier, i) => (
              <div key={i} className="rd-card rd-card-dark flex flex-col gap-3 p-8">
                <span className="text-[15px]" style={{ color: 'var(--rd-on-dark-2)' }}>
                  {tier.label}
                </span>
                <span className="text-[32px] font-medium leading-none tracking-[-0.03em] text-white md:text-[40px]">{tier.range}</span>
              </div>
            ))}
          </div>
          <div>
            <Link href="/resources/ai-automation-cost" className="rd-btn rd-btn-ghost">
              View detailed cost breakdown
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Section: Why Most AI Projects Don't Work */}
      <Section tone="white" title="Why Most AI Projects Don't Work">
        <div className="flex flex-col gap-10">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              'no integration with systems',
              'no clear workflows',
              'no business logic',
            ].map((reason, i) => (
              <div key={i} className="rd-card rd-card-light flex flex-col gap-4 p-6">
                <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="rd-h3">{reason}</p>
              </div>
            ))}
          </div>
          <p className="rd-lead border-l-2 pl-5 italic" style={{ borderColor: 'var(--rd-accent)', color: 'var(--rd-text)' }}>
            AI without systems = wasted investment.
          </p>
        </div>
      </Section>

      <Section tone="paper" title="Common Business Problems AI Automation Can Solve">
        <FeatureGrid items={problems.map((problem) => ({ title: problem.issue, description: problem.description }))} />
      </Section>

      {/* Section: Benefits */}
      <Section tone="white" title="Benefits of AI Automation Services">
        <CheckList items={benefits} />
      </Section>

      {/* Section: Automation Project Types */}
      <Section tone="paper" title="Types of AI Automation Projects We Support">
        <CheckList
          items={[
            'Lead Intake & Qualification Automation',
            'Sales & Follow-Up Automation',
            'Client & Vendor Communication Workflows',
            'ERP & CRM Automation',
            'Document & Form Processing Workflows',
            'Internal Approvals & Task Routing',
            'Notification & Alert Systems',
            'AI-Assisted Operational Tools',
          ]}
        />
      </Section>

      {/* Section: Our Approach */}
      <Section tone="white" title="Our Approach to AI Automation Services">
        <Steps dark={false} items={approach.map((item) => ({ title: item.step, description: item.description }))} />
      </Section>

      {/* Section: Related Services */}
      <Section tone="paper" title="Related Services">
        <div className="grid gap-3 md:grid-cols-2">
          {relatedServices.map((service, i) =>
            service.href ? (
              <Link
                key={i}
                href={service.href}
                className="rd-card rd-card-light group flex items-center justify-between gap-4 px-6 py-5"
              >
                <span className="text-[16px] font-medium transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{service.title}</span>
                <ArrowRight className="h-4 w-4 flex-none" style={{ color: 'var(--rd-text-3)' }} />
              </Link>
            ) : (
              <div key={i} className="rd-card rd-card-light flex items-center justify-between gap-4 px-6 py-5">
                <span className="text-[16px] font-medium">{service.title}</span>
              </div>
            ),
          )}
        </div>
      </Section>

      {/* Section: Who It's For */}
      <Section
        tone="white"
        title="Who This Service Is For"
        lead="AI automation services are a strong fit for businesses that want to reduce manual workload, improve process speed, and apply AI in ways that support actual operations. If your team is overloaded with repetitive tasks, if lead handling is slow, if information doesn't flow between systems, or if you need practical automation that ties to real business outcomes, this is the right fit."
      >
        <CheckList items={goodFitExamples} />
      </Section>

      {/* Section: FAQ */}
      <section className="rd rd-paper py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqItems.map((item) => ({ q: item.question, a: item.answer }))} />
        </div>
      </section>

      {/* Final CTA */}
      <CtaBand
        title="Want to Use AI to Improve Real Business Workflows, Not Just Experiment With It?"
        text="A good automation strategy starts with understanding your repetitive work, slow execution, and disconnected systems. Practical AI automation improves speed, consistency, and leverage. Let's discuss where automation creates the most impact for your business."
        action={<CtaLink href={`/qualify?type=ai-automation`}>Book a Strategy Call</CtaLink>}
        secondary={{ label: 'Discuss Your Automation Goals', href: `/qualify?type=ai-automation` }}
      />
      <section className="rd rd-white py-10">
        <div className="rd-container">
          <p className="text-[14px]" style={{ color: 'var(--rd-text-3)' }}>
            Syntecho is a <Link href="/" className="underline underline-offset-[3px]" style={{ color: 'var(--rd-accent)' }}>custom software development company</Link> specializing in AI automation systems that streamline operations and reduce manual work across your business.
          </p>
        </div>
      </section>
    </main>
  )
}
