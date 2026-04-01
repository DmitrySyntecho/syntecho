'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Cog, Code, Workflow, LayoutDashboard, Headphones, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBgDark } from '@/components/decorative-bg-dark'

const capabilities = [
  {
    icon: Cog,
    title: 'Business Systems Engineering',
    description: 'We audit, architect, and connect your CRM, billing, and operations into a unified system that eliminates data silos.',
    href: '/services/business-systems-engineering',
    color: 'oklch(0.72 0.15 195)', // teal
    bgColor: 'oklch(0.72 0.15 195 / 0.15)',
    ringColor: 'oklch(0.72 0.15 195 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.72 0.15 195 / 0.18), oklch(0.72 0.15 195 / 0.06))',
    hoverBorder: 'oklch(0.72 0.15 195 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.72 0.15 195 / 0.2), 0 0 64px oklch(0.72 0.15 195 / 0.08)',
  },
  {
    icon: Code,
    title: 'Custom Software Development',
    description: 'Web apps, internal tools, and customer-facing platforms built with modern frameworks for speed and scale.',
    href: '/services/custom-software-development-services',
    color: 'oklch(0.58 0.23 290)', // purple
    bgColor: 'oklch(0.58 0.23 290 / 0.15)',
    ringColor: 'oklch(0.58 0.23 290 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.58 0.23 290 / 0.18), oklch(0.58 0.23 290 / 0.06))',
    hoverBorder: 'oklch(0.58 0.23 290 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.58 0.23 290 / 0.2), 0 0 64px oklch(0.58 0.23 290 / 0.08)',
  },
  {
    icon: Workflow,
    title: 'API Integration Services',
    description: 'API integrations, workflow automation, and AI-powered processes that eliminate manual data entry and human error.',
    href: '/services/api-integration-services',
    color: 'oklch(0.72 0.19 145)', // green
    bgColor: 'oklch(0.72 0.19 145 / 0.15)',
    ringColor: 'oklch(0.72 0.19 145 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.72 0.19 145 / 0.18), oklch(0.72 0.19 145 / 0.06))',
    hoverBorder: 'oklch(0.72 0.19 145 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.72 0.19 145 / 0.2), 0 0 64px oklch(0.72 0.19 145 / 0.08)',
  },
  {
    icon: LayoutDashboard,
    title: 'Portal Development Services',
    description: 'Client portals, admin dashboards, and reporting interfaces that give your team and customers real-time visibility.',
    href: '/services/portal-development-services',
    color: 'oklch(0.75 0.18 60)', // amber
    bgColor: 'oklch(0.75 0.18 60 / 0.15)',
    ringColor: 'oklch(0.75 0.18 60 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.75 0.18 60 / 0.18), oklch(0.75 0.18 60 / 0.06))',
    hoverBorder: 'oklch(0.75 0.18 60 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.75 0.18 60 / 0.2), 0 0 64px oklch(0.75 0.18 60 / 0.08)',
  },
  {
    icon: Workflow,
    title: 'AI Automation Services',
    description: 'AI-powered automation, intelligent routing, and workflow optimization that reduce manual work and improve consistency.',
    href: '/services/ai-automation-services',
    color: 'oklch(0.7 0.19 340)', // pink
    bgColor: 'oklch(0.7 0.19 340 / 0.15)',
    ringColor: 'oklch(0.7 0.19 340 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.7 0.19 340 / 0.18), oklch(0.7 0.19 340 / 0.06))',
    hoverBorder: 'oklch(0.7 0.19 340 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.7 0.19 340 / 0.2), 0 0 64px oklch(0.7 0.19 340 / 0.08)',
  },
]

function CapabilityCard({ cap }: { cap: typeof capabilities[number] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={cap.href}
      className="group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300"
      style={
        hovered
          ? {
              background: cap.hoverBg,
              borderColor: cap.hoverBorder,
              boxShadow: cap.hoverShadow,
            }
          : undefined
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl ring-1"
        style={{ backgroundColor: cap.bgColor, boxShadow: `0 0 0 1px ${cap.ringColor}` }}
      >
        <cap.icon className="h-6 w-6" style={{ color: cap.color }} />
      </div>
      <h3 className="text-lg font-semibold text-foreground">{cap.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/60">
        {cap.description}
      </p>
      <div
        className="mt-4 flex items-center gap-1 text-sm font-medium opacity-0 transition-opacity group-hover:opacity-100"
        style={{ color: cap.color }}
      >
        Learn more <ArrowRight className="h-3.5 w-3.5" />
      </div>
    </Link>
  )
}

export function CapabilitiesSection() {
  return (
    <section className="relative py-24">
      <DecorativeBgDark variant="workflows" opacity={0.3} />
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Services</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Full-cycle engineering for growing businesses
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-foreground/60">
              From systems architecture to AI automation, we handle the full lifecycle
              of building, connecting, and scaling your technology.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => (
            <FadeIn key={cap.title} delay={index * 80}>
              <CapabilityCard cap={cap} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
