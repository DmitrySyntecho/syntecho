import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/ai-agent-development-services',
  },
  title: 'AI Agent Development Services | Syntecho',
  description: 'Build autonomous AI agents that handle scheduling, triage, customer interactions, and operational tasks — running 24/7 across your business systems.',
  keywords: 'ai agent development, autonomous agents, ai bots, chatbots, customer service agents, scheduling agents, ai agent services, intelligent automation',
  openGraph: {
    images: ogImage('AI Agent Development | Autonomous Business Agents | Syntecho', '/services/ai-agent-development-services'),
    title: 'AI Agent Development | Autonomous Business Agents | Syntecho',
    description: 'Deploy autonomous AI agents that handle customer interactions, scheduling, triage, data entry, and operational workflows.',
    type: 'website',
  },
}

const agentTypes = [
  {
    title: 'Customer Service Agents',
    description: 'Deploy AI agents that handle customer inquiries, support tickets, and FAQs. Provide instant responses and escalate complex issues to humans.',
  },
  {
    title: 'Scheduling & Calendar Agents',
    description: 'Automate appointment booking, meeting scheduling, and calendar coordination. Handle timezone conflicts and availability checks automatically.',
  },
  {
    title: 'Triage & Routing Agents',
    description: 'Intelligently classify and route incoming requests, leads, or support tickets to the right team or department. Ensure nothing gets missed.',
  },
  {
    title: 'Operational Workflow Agents',
    description: 'Deploy agents that execute multi-step workflows: process orders, generate reports, update records, and trigger actions across your systems.',
  },
  {
    title: 'Research & Analysis Agents',
    description: 'Build agents that gather information, analyze data, and provide insights. Perfect for competitive intelligence, market research, and data collection.',
  },
  {
    title: 'Integration & Sync Agents',
    description: 'Deploy agents that sync data between systems, maintain records, and ensure consistency. Run on schedule or trigger-based workflows.',
  },
]

const benefits = [
  'Availability 24/7 handling customer interactions and operational tasks without human intervention',
  'Cost efficiency replacing repetitive human tasks with automated agents that scale without hiring',
  'Consistency ensuring processes execute reliably the same way every time',
  'Faster response times providing instant answers and reducing wait times for users',
  'Better data by automating information gathering and consolidation across sources',
  'Staff focus allowing your team to concentrate on high-value strategic work',
]

const faqData = [
  {
    question: 'What\'s the difference between an AI agent and a chatbot?',
    answer: 'Chatbots are typically conversational interfaces for answering questions. AI agents are autonomous systems that take actions—updating records, executing workflows, scheduling meetings, or completing tasks. Agents can be conversational or run entirely in the background.',
  },
  {
    question: 'How long does it take to deploy an AI agent?',
    answer: 'Simple agents (customer service, FAQ chatbots) can be deployed in 2-4 weeks. Complex agents that integrate with multiple systems, manage approvals, or execute sophisticated workflows typically take 4-12 weeks. We start with a pilot agent to validate the approach.',
  },
  {
    question: 'Can AI agents connect to our existing systems?',
    answer: 'Yes. Agents integrate with APIs, databases, CRMs, ERPs, and other business systems. They can read data, write updates, trigger actions, and coordinate workflows across your entire tech stack. See our API Integration Services for more details.',
  },
  {
    question: 'What happens when an AI agent encounters something it can\'t handle?',
    answer: 'Agents are configured to escalate. When they encounter an issue outside their scope, they route to a human specialist, provide context, and hand off seamlessly. This hybrid approach combines AI efficiency with human judgment.',
  },
]

export default function AIAgentDevelopment() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'AI Agent Development Services',
          description: 'Develop and deploy autonomous AI agents for customer service, scheduling, operational workflows, and business automation.',
          provider: {
            '@type': 'Organization',
            name: 'Syntecho',
          },
        })}
      </script>
      <HeroWithAnimation
        title="AI Agent Development Services for Autonomous Business Automation"
        description="Deploy autonomous AI agents that handle customer interactions, scheduling, triage, and operational workflows — available 24/7 and integrated with your existing systems."
        bullets={[
          'Customer service, scheduling, and triage agents built to spec',
          'Agents integrated with your CRM, ERP, and communication tools',
          'Human escalation paths with full context handoff',
          'Available 24/7 with consistent, reliable execution every time',
        ]}
        primaryCTA={{ text: 'Discuss Your Agent Project', href: '/contact' }}
        animationType="ai"
      />
      <main>
        <Section tone="white" title="Types of AI Agents We Build">
          <FeatureGrid items={agentTypes.map((type) => ({ title: type.title, description: type.description }))} />
        </Section>

        <Section tone="paper" title="Expected Outcomes">
          <CheckList items={benefits} />
        </Section>

        <section className="rd rd-white py-24 md:py-28">
          <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
              <span className="rd-kicker">
                <span className="rd-shard" aria-hidden="true" />
                FAQ
              </span>
              <h2 className="rd-h2">Frequently Asked Questions</h2>
            </Reveal>
            <FaqList schema={false} items={faqData.map((faq) => ({ q: faq.question, a: faq.answer }))} />
          </div>
        </section>

        <CtaBand
          title="Ready to Deploy Autonomous Agents?"
          text="Let's discuss your agent use cases and build a roadmap for autonomous workflow automation."
          action={<CtaLink href="/qualify">Schedule Discovery Call</CtaLink>}
        />
      </main>
    </>
  )
}
