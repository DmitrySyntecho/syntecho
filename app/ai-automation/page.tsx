import Link from 'next/link'
import type { Metadata } from 'next'
import { Brain, Plug, GitBranch, Bot, BarChart3, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'AI Automation - Syntheco',
  description: 'Practical AI automation for business operations. AI integration, workflow automation, intelligent agents, reporting, and governance.',
}

const aiServices = [
  {
    icon: Brain,
    title: 'AI Overview',
    description: 'Understand where AI fits in your business. We assess your operations and identify the highest-impact opportunities for AI automation.',
    highlights: ['AI Readiness Assessment', 'ROI Analysis', 'Implementation Roadmap', 'Use Case Prioritization'],
    href: '/ai-automation/overview',
  },
  {
    icon: Plug,
    title: 'AI Integration',
    description: 'Embed AI models into your existing tools and workflows. We connect LLMs, vision models, and custom AI into the systems you already use.',
    highlights: ['LLM Integration', 'Document Processing', 'Classification', 'Embeddings'],
    href: '/ai-automation/integration',
  },
  {
    icon: GitBranch,
    title: 'AI Workflow Automation',
    description: 'Automate multi-step processes with AI-powered decision making. From data extraction to intelligent routing, we build workflows that think.',
    highlights: ['Process Automation', 'Intelligent Routing', 'Data Extraction', 'Decision Engines'],
    href: '/ai-automation/workflows',
  },
  {
    icon: Bot,
    title: 'AI Agents for Operations',
    description: 'Deploy autonomous agents that handle scheduling, triage, data entry, and customer interactions without human intervention.',
    highlights: ['Customer Agents', 'Scheduling Bots', 'Data Entry Agents', 'Triage Systems'],
    href: '/ai-automation/ai-agents',
  },
  {
    icon: BarChart3,
    title: 'AI Reporting & Insights',
    description: 'AI-powered dashboards and analytics that surface patterns humans miss. Natural language queries, anomaly detection, and predictive insights.',
    highlights: ['Predictive Analytics', 'Anomaly Detection', 'NL Queries', 'Auto-Reporting'],
    href: '/ai-automation/reporting-insights',
  },
  {
    icon: ShieldCheck,
    title: 'AI Security & Governance',
    description: 'Responsible AI deployment with data privacy, access control, prompt safety, and compliance built in from the start.',
    highlights: ['Data Privacy', 'Access Control', 'Prompt Safety', 'Compliance'],
    href: '/ai-automation/security-governance',
  },
]

export default function AIAutomationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[160px]" />
          <div className="absolute bottom-10 right-1/4 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[140px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">AI-Powered</span>
            </div>
            <h1 className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              AI Automation That{' '}
              <span className="gradient-text">Works Inside Your Business</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              We don&apos;t add AI for the sake of it. We deploy practical AI automation
              that solves real operational problems and pays for itself.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* AI Services Grid */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {aiServices.map((service, index) => (
              <FadeIn key={service.title} delay={index * 80}>
                <Link
                  href={service.href}
                  className="card-glow group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-8"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 ring-1 ring-accent/20">
                    <service.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">{service.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/60">
                    {service.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.highlights.map((h) => (
                      <span key={h} className="rounded-lg border border-border/50 bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-accent opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to see what AI can do for your business?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              Get a free AI readiness assessment. We&apos;ll identify the highest-impact opportunities in your operations.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Get a Free Assessment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
