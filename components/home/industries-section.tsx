'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Briefcase, Megaphone, Stethoscope, DollarSign, HardHat, CalendarCheck, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBgDark } from '@/components/decorative-bg-dark'

const industries = [
  {
    icon: Briefcase,
    title: 'Professional Services',
    description: 'Project management, time tracking, client portals, and proposal-to-invoice workflows for firms that run on systems.',
    href: '/industries/professional-services-software-development',
    color: 'oklch(0.7 0.18 250)',
    hoverBg: 'linear-gradient(135deg, oklch(0.7 0.18 250 / 0.18), oklch(0.7 0.18 250 / 0.06))',
    hoverBorder: 'oklch(0.7 0.18 250 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.7 0.18 250 / 0.2), 0 0 64px oklch(0.7 0.18 250 / 0.08)',
  },
  {
    icon: Megaphone,
    title: 'Marketing Agencies',
    description: 'Client reporting, campaign automation, CRM pipelines, and multi-platform integrations for agencies at scale.',
    href: '/industries/marketing-agencies-software-development',
    color: 'oklch(0.7 0.19 340)',
    hoverBg: 'linear-gradient(135deg, oklch(0.7 0.19 340 / 0.18), oklch(0.7 0.19 340 / 0.06))',
    hoverBorder: 'oklch(0.7 0.19 340 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.7 0.19 340 / 0.2), 0 0 64px oklch(0.7 0.19 340 / 0.08)',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare',
    description: 'HIPAA-compliant patient portals, EHR integrations, scheduling automation, and operations dashboards.',
    href: '/industries/healthcare-software-development',
    color: 'oklch(0.72 0.15 195)',
    hoverBg: 'linear-gradient(135deg, oklch(0.72 0.15 195 / 0.18), oklch(0.72 0.15 195 / 0.06))',
    hoverBorder: 'oklch(0.72 0.15 195 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.72 0.15 195 / 0.2), 0 0 64px oklch(0.72 0.15 195 / 0.08)',
  },
  {
    icon: DollarSign,
    title: 'Finance & Lending',
    description: 'Loan origination, compliance workflows, payment automation, and financial reporting dashboards.',
    href: '/industries/finance-lending-operations-software',
    color: 'oklch(0.72 0.19 145)',
    hoverBg: 'linear-gradient(135deg, oklch(0.72 0.19 145 / 0.18), oklch(0.72 0.19 145 / 0.06))',
    hoverBorder: 'oklch(0.72 0.19 145 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.72 0.19 145 / 0.2), 0 0 64px oklch(0.72 0.19 145 / 0.08)',
  },
  {
    icon: HardHat,
    title: 'Construction & Trades',
    description: 'Job management, estimating, scheduling, dispatch, and field-to-office workflow automation.',
    href: '/industries/construction-trades-software',
    color: 'oklch(0.75 0.18 60)',
    hoverBg: 'linear-gradient(135deg, oklch(0.75 0.18 60 / 0.18), oklch(0.75 0.18 60 / 0.06))',
    hoverBorder: 'oklch(0.75 0.18 60 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.75 0.18 60 / 0.2), 0 0 64px oklch(0.75 0.18 60 / 0.08)',
  },
  {
    icon: CalendarCheck,
    title: 'Events & Operations',
    description: 'Venue management, event scheduling, vendor coordination, and attendee engagement platforms.',
    href: '/industries/events-operations-software',
    color: 'oklch(0.58 0.23 290)',
    hoverBg: 'linear-gradient(135deg, oklch(0.58 0.23 290 / 0.18), oklch(0.58 0.23 290 / 0.06))',
    hoverBorder: 'oklch(0.58 0.23 290 / 0.5)',
    hoverShadow: '0 0 32px oklch(0.58 0.23 290 / 0.2), 0 0 64px oklch(0.58 0.23 290 / 0.08)',
  },
]

function IndustryCard({ item }: { item: typeof industries[number] }) {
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

export function IndustriesSection() {
  return (
    <section className="relative py-24">
      <DecorativeBgDark variant="automation" opacity={0.3} />
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Industries</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Built for businesses like yours
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-foreground/60">
              We bring deep expertise in the industries where operational efficiency
              and system integration matter most.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item, index) => (
            <FadeIn key={item.title} delay={index * 80}>
              <IndustryCard item={item} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={500}>
          <div className="mt-12 text-center">
            <Link
              href="/industries"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              See all industries <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
