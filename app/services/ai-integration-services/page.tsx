import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, Bot, Zap, Brain, BarChart3, Workflow, Database, Settings, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { HeroWithAnimation } from '@/components/hero-with-animation'

export const metadata: Metadata = {
  alternates: {
    canonical: '/services/ai-integration-services',
  },
  title: 'AI Integration Services | Connect AI to Your Business Systems | Syntecho',
  description: 'Syntecho provides AI integration services that connect AI tools, models, and automation into your existing business systems, workflows, and applications.',
  keywords: 'ai integration services, ai integration company, integrate ai into business, ai system integration, business ai integration, ai api integration, ai workflow integration',
  openGraph: {
    title: 'AI Integration Services | Syntecho',
    description: 'Connect AI tools, models, and automation into your existing business systems and workflows.',
    type: 'website',
  },
}

const integrationTypes = [
  {
    icon: Bot,
    title: 'AI into CRM & Sales Tools',
    description: 'Embed AI into Salesforce, HubSpot, or custom CRMs to automate lead scoring, follow-up drafting, and deal forecasting.',
  },
  {
    icon: Database,
    title: 'AI into ERP Systems',
    description: 'Connect AI models to Odoo, NetSuite, or SAP to automate data entry, anomaly detection, and operational predictions.',
  },
  {
    icon: Workflow,
    title: 'AI-Powered Workflow Automation',
    description: 'Integrate AI into existing workflows so documents, approvals, and tasks are processed intelligently and automatically.',
  },
  {
    icon: Brain,
    title: 'LLM & Model API Integrations',
    description: 'Connect OpenAI, Anthropic, Google, or custom fine-tuned models to your products and internal tools via API.',
  },
  {
    icon: BarChart3,
    title: 'AI into Analytics & Reporting',
    description: 'Add AI-generated insights, natural language querying, and predictive analytics to your BI dashboards and data tools.',
  },
  {
    icon: Settings,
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

      {/* What We Integrate */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Integration Types</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Types of AI Integrations We Build
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              We embed AI into the systems your business already runs on — connecting models and automation to where decisions actually happen.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {integrationTypes.map((item, idx) => {
              const Icon = item.icon
              return (
                <FadeIn key={item.title} delay={idx * 50}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 hover:border-primary/50 hover:bg-primary/5 transition-all h-full">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Use Cases</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Common AI Integration Use Cases
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {useCases.map((item, idx) => (
              <FadeIn key={item.title} delay={idx * 60}>
                <div className="rounded-xl border border-border/50 bg-background/50 p-6">
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Impact</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              What AI Integration Delivers
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {benefits.map((benefit, idx) => (
              <FadeIn key={benefit} delay={idx * 50}>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Frequently Asked Questions
            </h2>
          </FadeIn>
          <div className="mt-12 space-y-4">
            {faqs.map((faq, idx) => (
              <FadeIn key={faq.question} delay={idx * 50}>
                <details className="group rounded-xl border border-border/50 bg-background/50 p-6 cursor-pointer hover:border-primary/30 transition-colors">
                  <summary className="flex items-center justify-between font-semibold text-foreground">
                    {faq.question}
                    <span className="ml-4 shrink-0 transition-transform group-open:rotate-180">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Related</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Related Services</h2>
          </FadeIn>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'AI Agent Development Services', href: '/services/ai-agent-development-services' },
              { title: 'AI Automation Services', href: '/services/ai-automation-services' },
              { title: 'API Integration Services', href: '/services/api-integration-services' },
              { title: 'Custom Software Development', href: '/services/custom-software-development-services' },
              { title: 'AI Software Development', href: '/ai-software-development' },
              { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
            ].map((s, idx) => (
              <FadeIn key={s.title} delay={idx * 40}>
                <Link href={s.href} className="group flex items-center justify-between rounded-xl border border-border/50 bg-background/50 p-5 hover:border-primary/50 hover:bg-primary/5 transition-all">
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors">{s.title}</span>
                  <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to Integrate AI into Your Business?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Let&apos;s map your current systems and identify where AI integration delivers the clearest ROI for your operations.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Start the Conversation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/tools/ai-readiness-assessment"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Take the AI Readiness Assessment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
