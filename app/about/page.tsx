import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Target, Zap, Users, Shield, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/about',
  },
  title: 'About Syntecho | Custom Software & AI Automation Company',
  description: 'Syntecho is a custom software development company that builds business systems, AI automation, and ERP integrations for growing companies across the US.',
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
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left */}
            <div className="flex flex-col gap-5">
              <FadeIn>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">About Syntecho</span>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                  Building the Systems That Power Business Growth
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  We engineer the systems that power growing businesses — from initial architecture through production deployment and ongoing support. Custom software, AI automation, and platform integrations built to last.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Custom software built for your exact business processes',
                    'AI automation that eliminates manual, repetitive work',
                    'ERP & CRM integrations that unify your operations',
                    'Full code ownership — no vendor lock-in, ever',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={330}>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
                  >
                    Start a Conversation <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
                  >
                    View Our Work
                  </Link>
                </div>
              </FadeIn>
            </div>

            {/* Right: Stats */}
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm">
                  <div className="gradient-text-bright text-3xl font-bold">{s.value}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{s.label}</div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-light py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Approach</span>
              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
                We build systems, not just software
              </h2>
              <p className="mt-4 leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
                Most development shops deliver code. We deliver outcomes. That means understanding
                your business operations first, then architecting technology that eliminates bottlenecks,
                connects your tools, and automates the work your team shouldn&apos;t be doing manually.
              </p>
              <p className="mt-4 leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
                Whether you&apos;re running on Odoo, Salesforce, HubSpot, or a patchwork of spreadsheets,
                we meet you where you are and build toward where you&apos;re going.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat) => (
                <div key={stat.label} className="card-light rounded-2xl border p-6 text-center" style={{ backgroundColor: 'oklch(1 0 0)', borderColor: 'oklch(0.9 0.01 285)' }}>
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="mt-2 text-sm font-medium" style={{ color: 'oklch(0.45 0.02 285)' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">What We Stand For</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Principles that guide every engagement
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${value.color.replace(')', ' / 0.15)')}` }}
                >
                  <value.icon className="h-5 w-5" style={{ color: value.color }} />
                </div>
                <h3 className="text-base font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-light py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
            Ready to build something real?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
            Tell us about your systems and we&apos;ll come back with a clear plan --
            no sales pitch, just an engineering conversation.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/tools/ai-readiness-assessment"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
            >
              Get an Assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary" style={{ color: 'oklch(0.3 0.02 285)' }}
            >
              Book a Call
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
