import type { Metadata } from 'next'
import { Target, Zap, Users, Shield } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, Split, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'About US | Syntecho',
    description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integrating systems.',
    url: '/about',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('About US | Syntecho', '/about'),
  },
  alternates: {
    canonical: '/about',
  },
  title: 'About US | Syntecho',
  description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integrating systems.',
}

const values = [
  {
    icon: Target,
    title: 'Systems Thinking',
    description: "We don't build features in isolation. Every solution is designed to connect, automate, and scale within your broader business infrastructure — not just solve today's problem.",
    color: 'oklch(0.72 0.15 195)',
  },
  {
    icon: Zap,
    title: 'Velocity Without Shortcuts',
    description: 'We move fast without cutting corners. Sprint-based delivery with continuous demo cycles means faster time to value — without the technical debt that slows you down later.',
    color: 'oklch(0.58 0.23 290)',
  },
  {
    icon: Users,
    title: 'Partnership Over Projects',
    description: "We operate as an embedded partner, not an outside contractor. We're invested in your outcomes beyond the delivery milestone — and measure success the same way you do.",
    color: 'oklch(0.72 0.19 145)',
  },
  {
    icon: Shield,
    title: 'Transparency & Ownership',
    description: 'You own the code, the data, and the roadmap. No vendor lock-in, no black boxes, no surprises. Full intellectual property transfer on every engagement.',
    color: 'oklch(0.75 0.18 60)',
  },
]

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Retention' },
  { value: '6', label: 'Industries Served' },
  { value: '4.9/5', label: 'Avg. Satisfaction' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Syntecho"
        title="About Syntecho: Engineering Business Growth"
        description="We engineer the systems that power growing businesses — from initial architecture through production deployment and ongoing support. Custom software, AI automation, and platform integrations built to last."
        bullets={[
          'Custom software built for your exact business processes',
          'AI automation that eliminates manual, repetitive work',
          'ERP & CRM integrations that unify your operations',
          'Full code ownership — no vendor lock-in, ever',
        ]}
        cta={{ label: 'Start a Conversation', href: '/contact' }}
        secondary={{ label: 'View Our Work', href: '/work' }}
        scene="about"
      />

      <Split
        tone="white"
        kicker="Our Approach"
        title="We build systems, not just software"
        media={
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rd-card rd-card-light flex flex-col gap-2 p-6">
                <div className="text-[36px] font-medium leading-none tracking-[-0.03em] md:text-[44px]" style={{ color: 'var(--rd-accent)' }}>
                  {stat.value}
                </div>
                <div className="text-[14px]" style={{ color: 'var(--rd-text-3)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        }
        flip
      >
        <p>
          Most development shops deliver code. We deliver outcomes. That means understanding
          your business operations first, then architecting technology that eliminates bottlenecks,
          connects your tools, and automates the work your team shouldn&apos;t be doing manually.
        </p>
        <p>
          Whether you&apos;re running on Odoo, Salesforce, HubSpot, or a patchwork of spreadsheets,
          we meet you where you are and build toward where you&apos;re going.
        </p>
      </Split>

      <Section tone="paper" kicker="What We Stand For" title="Principles that guide every engagement">
        <FeatureGrid cols={4} items={values.map((value) => ({ title: value.title, description: value.description }))} />
      </Section>

      <CtaBand
        title="Ready to build something real?"
        text={
          <>
            Tell us about your systems and we&apos;ll come back with a clear plan --
            no sales pitch, just an engineering conversation.
          </>
        }
        action={<CtaLink href="/tools/ai-readiness-assessment">Get an Assessment</CtaLink>}
        secondary={{ label: 'Book a Call', href: '/contact' }}
      />
    </>
  )
}
