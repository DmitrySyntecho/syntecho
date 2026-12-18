import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/ai-integration-services',
  },
  title: 'AI Integration Services | Connect AI to Your Business Systems | Syntecho',
  description: 'Syntecho provides AI integration services that connect AI tools, models, and automation into your existing business systems, workflows, and applications.',
  keywords: 'ai integration services, ai integration company, integrate ai into business, ai system integration, business ai integration, ai api integration, ai workflow integration',
  openGraph: {
    images: ogImage('AI Integration Services | Syntecho', '/services/ai-integration-services'),
    title: 'AI Integration Services | Syntecho',
    description: 'Connect AI tools, models, and automation into your existing business systems and workflows.',
    type: 'website',
  },
}

const integrationTypes = [
  {
    title: 'AI into CRM & Sales Tools',
    description: 'Embed AI into Salesforce, HubSpot, or custom CRMs to automate lead scoring, follow-up drafting, and deal forecasting.',
  },
  {
    title: 'AI into ERP Systems',
    description: 'Connect AI models to Odoo, NetSuite, or SAP to automate data entry, anomaly detection, and operational predictions.',
  },
  {
    title: 'AI-Powered Workflow Automation',
    description: 'Integrate AI into existing workflows so documents, approvals, and tasks are processed intelligently and automatically.',
  },
  {
    title: 'LLM & Model API Integrations',
    description: 'Connect OpenAI, Anthropic, Google, or custom fine-tuned models to your products and internal tools via API.',
  },
  {
    title: 'AI into Analytics & Reporting',
    description: 'Add AI-generated insights, natural language querying, and predictive analytics to your BI dashboards and data tools.',
  },
  {
    title: 'Custom AI Middleware & Pipelines',
    description: 'Build custom data pipelines and middleware layers that connect AI models to legacy systems and proprietary platforms.',
  },
]

const useCases = [
  {
    title: 'Document Processing Automation',
    description: 'Extract structured data from invoices, contracts, and forms. Route documents and trigger downstream workflows without manual handling.',
  },
  {
    title: 'AI-Powered Customer Support',
    description: 'Integrate AI into your helpdesk or communication platform to answer questions, summarize tickets, and escalate intelligently.',
  },
  {
    title: 'Predictive Operations',
    description: 'Connect AI models to operational data streams to predict demand, flag anomalies, and surface recommendations in real time.',
  },
  {
    title: 'Smart Search & Knowledge Retrieval',
    description: 'Embed semantic search and RAG pipelines into internal tools so teams can find information using natural language queries.',
  },
]

const benefits = [
  'AI works inside your existing systems — no workflow disruption for your team',
  'Faster processing and fewer manual handoffs across operations',
  'Consistent, accurate outputs replacing error-prone manual data work',
  'Scalable automation that grows without proportional headcount increases',
  'Clear ROI tied to specific business processes and time savings',
  'Maintained data control and security — AI runs in your infrastructure',
]

const faqs = [
  {
    question: 'What are AI integration services?',
    answer: 'AI integration services connect AI models, tools, and automation capabilities into your existing business systems and workflows. Rather than replacing your tools, AI integration makes them smarter — automating decisions, extracting data, generating content, or triggering actions based on AI outputs.',
  },
  {
    question: 'How is AI integration different from building an AI product?',
    answer: 'Building an AI product means creating something new from scratch. AI integration means embedding AI capabilities into systems you already use — your CRM, ERP, communication tools, or internal platforms. Integration is typically faster and delivers ROI sooner since it leverages existing infrastructure.',
  },
  {
    question: 'Which AI models and platforms do you integrate with?',
    answer: 'We work with all major AI providers including OpenAI (GPT-4, GPT-4o), Anthropic (Claude), Google (Gemini), and open-source models like Llama. We also integrate with AI-native platforms like LangChain and build custom fine-tuned models when required by your use case.',
  },
  {
    question: 'Can AI be integrated into our legacy systems?',
    answer: 'Yes, often through middleware and API layers that bridge legacy systems with modern AI APIs. Even systems without native AI support can benefit from integration through data extraction, transformation, and routing pipelines we build around them.',
  },
  {
    question: 'How do you handle data security with AI integrations?',
    answer: 'We design integrations with data security as a priority — including data masking, access controls, and the option to run AI models on-premise or in private cloud environments. We never send sensitive business data to third-party AI providers without your explicit architectural decision and consent.',
  },
]

export default function AIIntegrationServices() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'AI Integration Services',
          description: 'AI integration services that connect AI tools, models, and automation into your existing business systems and workflows.',
          provider: { '@type': 'Organization', name: 'Syntecho' },
        })}
      </script>

      <HeroWithAnimation
        title="AI Integration Services for Connected Business Systems"
        description="Syntecho connects AI tools, models, and automation capabilities into your existing systems and workflows — so AI works where your team already works."
        bullets={[
          'Integrate OpenAI, Anthropic, Google, and custom AI models',
          'AI embedded into your CRM, ERP, and operational tools',
          'Document processing, smart search, and workflow automation',
          'Secure data handling with full control over your AI pipeline',
        ]}
        primaryCTA={{ text: 'Discuss Your AI Integration', href: '/contact' }}
        animationType="ai"
      />

      <Section
        tone="white"
        kicker="Integration Types"
        title="Types of AI Integrations We Build"
        lead="We embed AI into the systems your business already runs on — connecting models and automation to where decisions actually happen."
      >
        <FeatureGrid items={integrationTypes.map((item) => ({ title: item.title, description: item.description }))} />
      </Section>

      <Section tone="paper" kicker="Use Cases" title="Common AI Integration Use Cases">
        <FeatureGrid cols={2} items={useCases} />
      </Section>

      <Section tone="white" kicker="Impact" title="What AI Integration Delivers">
        <CheckList items={benefits} />
      </Section>

      <section className="rd rd-paper py-24 md:py-28">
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

      <Section tone="white" kicker="Related" title="Related Services">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'AI Agent Development Services', href: '/services/ai-agent-development-services' },
            { title: 'AI Automation Services', href: '/services/ai-automation-services' },
            { title: 'API Integration Services', href: '/services/api-integration-services' },
            { title: 'Custom Software Development', href: '/services/custom-software-development-services' },
            { title: 'AI Software Development', href: '/ai-software-development' },
            { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
          ].map((s) => (
            <Link key={s.title} href={s.href} className="rd-card rd-card-light group flex items-center justify-between gap-4 p-5">
              <span className="text-[16px] font-medium transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{s.title}</span>
              <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: 'var(--rd-text-3)' }} />
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Ready to Integrate AI into Your Business?"
        text="Let's map your current systems and identify where AI integration delivers the clearest ROI for your operations."
        action={<CtaLink href="/contact">Start the Conversation</CtaLink>}
        secondary={{ label: 'Take the AI Readiness Assessment', href: '/tools/ai-readiness-assessment' }}
      />
    </>
  )
}
