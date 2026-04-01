import Link from 'next/link'
import type { Metadata } from 'next'
import { Bot, Brain, Zap, TrendingUp, CheckCircle2, MessageSquare, Calendar, Settings, AlertCircle, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/services/ai-agent-development-services',
  },
  title: 'AI Agent Development Services | Autonomous Business Agents | Syntecho',
  description: 'Develop autonomous AI agents that handle scheduling, triage, customer interactions, and operational tasks. Deploy intelligent bots that work 24/7 across your business.',
  keywords: 'ai agent development, autonomous agents, ai bots, chatbots, customer service agents, scheduling agents, ai agent services, intelligent automation',
  openGraph: {
    title: 'AI Agent Development | Autonomous Business Agents | Syntecho',
    description: 'Deploy autonomous AI agents that handle customer interactions, scheduling, triage, data entry, and operational workflows.',
    type: 'website',
  },
}

const agentTypes = [
  {
    icon: MessageSquare,
    title: 'Customer Service Agents',
    description: 'Deploy AI agents that handle customer inquiries, support tickets, and FAQs. Provide instant responses and escalate complex issues to humans.',
  },
  {
    icon: Calendar,
    title: 'Scheduling & Calendar Agents',
    description: 'Automate appointment booking, meeting scheduling, and calendar coordination. Handle timezone conflicts and availability checks automatically.',
  },
  {
    icon: AlertCircle,
    title: 'Triage & Routing Agents',
    description: 'Intelligently classify and route incoming requests, leads, or support tickets to the right team or department. Ensure nothing gets missed.',
  },
  {
    icon: Settings,
    title: 'Operational Workflow Agents',
    description: 'Deploy agents that execute multi-step workflows: process orders, generate reports, update records, and trigger actions across your systems.',
  },
  {
    icon: Brain,
    title: 'Research & Analysis Agents',
    description: 'Build agents that gather information, analyze data, and provide insights. Perfect for competitive intelligence, market research, and data collection.',
  },
  {
    icon: Zap,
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
    answer: 'Yes. Agents integrate with APIs, databases, CRMs, ERPs, and other business systems. They can read data, write updates, trigger actions, and coordinate workflows across your entire tech stack. See our <Link href="/services/api-integration-services" className="text-primary hover:underline">API Integration Services</Link> for more details.',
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
      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
        {/* Hero */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="mx-auto max-w-5xl px-6">
            <FadeIn>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                <div className="h-1.5 w-1.5 bg-green-500 rounded-full" />
                <span className="text-xs font-medium uppercase tracking-wider text-primary">AI Services</span>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground mb-6">
                AI Agent Development Services
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-lg text-foreground/70 max-w-2xl mb-8">
                Deploy autonomous AI agents that handle customer interactions, scheduling, triage, and operational workflows. Available 24/7, consistent, and integrated with your systems.
              </p>
            </FadeIn>
            <FadeIn delay={300}>
              <div className="flex flex-wrap gap-3">
                <Link href="/qualify" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
                  Discuss Your Agent Project <ArrowRight size={18} />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5">
                  Ask Questions
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Agent Types */}
        <section className="py-16 px-6">
          <div className="mx-auto max-w-5xl">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12">Types of AI Agents We Build</h2>
            </FadeIn>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {agentTypes.map((type, i) => (
                <FadeIn key={i} delay={i * 50}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 hover:border-primary/30 transition-colors">
                    <type.icon size={32} className="text-primary mb-3" />
                    <h3 className="font-bold text-foreground mb-2">{type.title}</h3>
                    <p className="text-sm text-foreground/70">{type.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 px-6 bg-card/30">
          <div className="mx-auto max-w-5xl">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12">Expected Outcomes</h2>
            </FadeIn>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, i) => (
                <FadeIn key={i} delay={i * 40}>
                  <div className="flex gap-3">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/70">{benefit}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-6">
          <div className="mx-auto max-w-5xl">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12">Frequently Asked Questions</h2>
            </FadeIn>
            <div className="space-y-6">
              {faqData.map((faq, i) => (
                <FadeIn key={i} delay={i * 50}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                    <h3 className="font-bold text-foreground mb-3">{faq.question}</h3>
                    <p className="text-foreground/70">{faq.answer}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-6 text-center border-t border-border/50">
          <div className="mx-auto max-w-4xl">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Deploy Autonomous Agents?</h2>
              <p className="text-foreground/70 mb-8">Let's discuss your agent use cases and build a roadmap for autonomous workflow automation.</p>
              <Link href="/qualify" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
                Schedule Discovery Call <ArrowRight size={18} />
              </Link>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  )
}
