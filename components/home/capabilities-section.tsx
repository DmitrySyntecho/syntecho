'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Globe, Users, Phone, CreditCard, Workflow, Shield, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const capabilities = [
  {
    icon: Globe,
    title: 'Web & Web Apps',
    description: 'Custom websites and web applications built with modern frameworks for speed, scalability, and great UX.',
    href: '/services/custom-software-development',
    color: 'oklch(0.58 0.23 290)', // purple
    bgColor: 'oklch(0.58 0.23 290 / 0.15)',
    ringColor: 'oklch(0.58 0.23 290 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.58 0.23 290 / 0.18), oklch(0.58 0.23 290 / 0.06))',
    hoverBorder: 'oklch(0.58 0.23 290 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.58 0.23 290 / 0.2), 0 0 64px oklch(0.58 0.23 290 / 0.08)',
  },
  {
    icon: Users,
    title: 'CRM Integration',
    description: 'HubSpot and Salesforce integrations that keep your sales pipeline clean and your data flowing.',
    href: '/services/crm-integration',
    color: 'oklch(0.72 0.15 195)', // teal
    bgColor: 'oklch(0.72 0.15 195 / 0.15)',
    ringColor: 'oklch(0.72 0.15 195 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.72 0.15 195 / 0.18), oklch(0.72 0.15 195 / 0.06))',
    hoverBorder: 'oklch(0.72 0.15 195 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.72 0.15 195 / 0.2), 0 0 64px oklch(0.72 0.15 195 / 0.08)',
  },
  {
    icon: Phone,
    title: 'Call Tracking & Attribution',
    description: 'Connect call data to marketing campaigns so you know exactly what drives revenue.',
    href: '/services/call-tracking-attribution',
    color: 'oklch(0.75 0.18 60)', // amber/orange
    bgColor: 'oklch(0.75 0.18 60 / 0.15)',
    ringColor: 'oklch(0.75 0.18 60 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.75 0.18 60 / 0.18), oklch(0.75 0.18 60 / 0.06))',
    hoverBorder: 'oklch(0.75 0.18 60 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.75 0.18 60 / 0.2), 0 0 64px oklch(0.75 0.18 60 / 0.08)',
  },
  {
    icon: CreditCard,
    title: 'Payments & Accounting',
    description: 'Stripe and QuickBooks integrations that automate invoicing, reconciliation, and reporting.',
    href: '/services/payments-accounting',
    color: 'oklch(0.7 0.19 340)', // pink
    bgColor: 'oklch(0.7 0.19 340 / 0.15)',
    ringColor: 'oklch(0.7 0.19 340 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.7 0.19 340 / 0.18), oklch(0.7 0.19 340 / 0.06))',
    hoverBorder: 'oklch(0.7 0.19 340 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.7 0.19 340 / 0.2), 0 0 64px oklch(0.7 0.19 340 / 0.08)',
  },
  {
    icon: Workflow,
    title: 'API Integrations & Automation',
    description: 'Connect any system with custom APIs and automated workflows that eliminate manual data entry.',
    href: '/services/api-integrations',
    color: 'oklch(0.72 0.19 145)', // green
    bgColor: 'oklch(0.72 0.19 145 / 0.15)',
    ringColor: 'oklch(0.72 0.19 145 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.72 0.19 145 / 0.18), oklch(0.72 0.19 145 / 0.06))',
    hoverBorder: 'oklch(0.72 0.19 145 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.72 0.19 145 / 0.2), 0 0 64px oklch(0.72 0.19 145 / 0.08)',
  },
  {
    icon: Shield,
    title: 'Cloud, Performance & Security',
    description: 'Cloudflare, AWS, and infrastructure hardening to keep your systems fast and protected.',
    href: '/services/cloud-performance-security',
    color: 'oklch(0.7 0.18 250)', // blue
    bgColor: 'oklch(0.7 0.18 250 / 0.15)',
    ringColor: 'oklch(0.7 0.18 250 / 0.25)',
    hoverBg: 'linear-gradient(135deg, oklch(0.7 0.18 250 / 0.18), oklch(0.7 0.18 250 / 0.06))',
    hoverBorder: 'oklch(0.7 0.18 250 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.7 0.18 250 / 0.2), 0 0 64px oklch(0.7 0.18 250 / 0.08)',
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
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">What We Do</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              End-to-end capabilities for modern businesses
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-foreground/60">
              From building your application to connecting every tool in your stack,
              we handle the full lifecycle.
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
