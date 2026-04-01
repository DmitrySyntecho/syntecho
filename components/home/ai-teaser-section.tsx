'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Brain, Plug, GitBranch, Bot, BarChart3, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBg } from '@/components/decorative-bg'

const aiCapabilities = [
  {
    icon: Brain,
    title: 'AI Overview',
    description: 'Understand how AI fits into your business operations and where it creates the most value.',
    href: '/ai-automation/overview',
    color: 'oklch(0.72 0.15 195)',
    hoverBg: 'linear-gradient(135deg, oklch(0.72 0.15 195 / 0.18), oklch(0.72 0.15 195 / 0.06))',
    hoverBorder: 'oklch(0.72 0.15 195 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.72 0.15 195 / 0.2), 0 0 64px oklch(0.72 0.15 195 / 0.08)',
  },
  {
    icon: Plug,
    title: 'AI Integration',
    description: 'Embed AI models into your existing tools and workflows without replacing what works.',
    href: '/ai-automation/integration',
    color: 'oklch(0.58 0.23 290)',
    hoverBg: 'linear-gradient(135deg, oklch(0.58 0.23 290 / 0.18), oklch(0.58 0.23 290 / 0.06))',
    hoverBorder: 'oklch(0.58 0.23 290 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.58 0.23 290 / 0.2), 0 0 64px oklch(0.58 0.23 290 / 0.08)',
  },
  {
    icon: GitBranch,
    title: 'Workflow Automation',
    description: 'Automate multi-step processes across your stack with AI-powered decision making.',
    href: '/ai-automation/workflows',
    color: 'oklch(0.72 0.19 145)',
    hoverBg: 'linear-gradient(135deg, oklch(0.72 0.19 145 / 0.18), oklch(0.72 0.19 145 / 0.06))',
    hoverBorder: 'oklch(0.72 0.19 145 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.72 0.19 145 / 0.2), 0 0 64px oklch(0.72 0.19 145 / 0.08)',
  },
  {
    icon: Bot,
    title: 'AI Agents',
    description: 'Deploy autonomous agents that handle scheduling, triage, data entry, and customer interactions.',
    href: '/ai-automation/ai-agents',
    color: 'oklch(0.75 0.18 60)',
    hoverBg: 'linear-gradient(135deg, oklch(0.75 0.18 60 / 0.18), oklch(0.75 0.18 60 / 0.06))',
    hoverBorder: 'oklch(0.75 0.18 60 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.75 0.18 60 / 0.2), 0 0 64px oklch(0.75 0.18 60 / 0.08)',
  },
  {
    icon: BarChart3,
    title: 'Reporting & Insights',
    description: 'AI-powered dashboards and analytics that surface patterns humans miss.',
    href: '/ai-automation/reporting-insights',
    color: 'oklch(0.7 0.19 340)',
    hoverBg: 'linear-gradient(135deg, oklch(0.7 0.19 340 / 0.18), oklch(0.7 0.19 340 / 0.06))',
    hoverBorder: 'oklch(0.7 0.19 340 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.7 0.19 340 / 0.2), 0 0 64px oklch(0.7 0.19 340 / 0.08)',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Governance',
    description: 'Responsible AI deployment with data privacy, access control, and compliance built in.',
    href: '/ai-automation/security-governance',
    color: 'oklch(0.7 0.18 250)',
    hoverBg: 'linear-gradient(135deg, oklch(0.7 0.18 250 / 0.18), oklch(0.7 0.18 250 / 0.06))',
    hoverBorder: 'oklch(0.7 0.18 250 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.7 0.18 250 / 0.2), 0 0 64px oklch(0.7 0.18 250 / 0.08)',
  },
]

function AICard({ item }: { item: typeof aiCapabilities[number] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={item.href}
      className="group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-5 transition-all duration-300"
      style={
        hovered
          ? { background: item.hoverBg, borderColor: item.hoverBorder, boxShadow: item.hoverShadow }
          : undefined
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${item.color.replace(')', ' / 0.15)')}` }}
      >
        <item.icon className="h-5 w-5" style={{ color: item.color }} />
      </div>
      <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-foreground/60">{item.description}</p>
      <div className="mt-3 flex items-center gap-1 text-sm font-medium opacity-0 transition-opacity group-hover:opacity-100" style={{ color: item.color }}>
        Learn more <ArrowRight className="h-3.5 w-3.5" />
      </div>
    </Link>
  )
}

export function AITeaserSection() {
  return (
    <section className="section-light relative py-24">
      <DecorativeBg variant="code" opacity={0.35} />
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">AI-Powered</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
              AI Automation That Works Inside Your Business
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
              We don&apos;t just add AI for the sake of it. We deploy practical AI automation
              that solves real operational problems and pays for itself.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aiCapabilities.map((item, index) => (
            <FadeIn key={item.title} delay={index * 80}>
              <AICard item={item} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={500}>
          <div className="mt-12 text-center">
            <Link
              href="/services/ai-automation-services"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent/10 px-6 py-3 text-sm font-semibold text-accent transition-all hover:bg-accent/20"
            >
              Explore AI Automation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
