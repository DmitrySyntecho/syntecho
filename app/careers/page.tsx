import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Users, Zap, Shield, Heart } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/careers',
  },
  title: 'Careers at Syntecho | Software Development Jobs',
  description: 'Explore career opportunities at Syntecho. We hire talented software engineers, AI developers, and technical consultants who want to build real business systems.',
}

const perks = [
  {
    icon: Zap,
    title: 'Real Impact',
    description: 'Work on systems that directly power business operations for real companies — not feature factories or internal tools that nobody uses.',
    color: 'oklch(0.72 0.15 195)',
  },
  {
    icon: Users,
    title: 'Small, Senior Team',
    description: 'No bloated hierarchies. Work directly with experienced engineers and client stakeholders on projects that matter.',
    color: 'oklch(0.58 0.23 290)',
  },
  {
    icon: Shield,
    title: 'Ownership Culture',
    description: 'You own your work. We trust our team to make decisions, propose solutions, and take responsibility for outcomes.',
    color: 'oklch(0.72 0.19 145)',
  },
  {
    icon: Heart,
    title: 'Fully Remote',
    description: 'Work from wherever you do your best work. Async-first culture with structured weekly syncs and clear expectations.',
    color: 'oklch(0.75 0.18 60)',
  },
]

export default function CareersPage() {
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
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Careers</span>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                  Build Real Systems. Work With Great People.
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  Syntecho is a small, senior engineering team that builds custom software, AI automation, and ERP systems for growing businesses. We hire people who take ownership and care about the work.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Senior engineers working directly with clients',
                    'Async-first culture with full remote flexibility',
                    'Projects with real scope and business impact',
                    'Full ownership of your work from day one',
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
                    Get in Touch <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>

            {/* Right: stats */}
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { value: 'Remote', label: 'Work Anywhere' },
                { value: 'Senior', label: 'Team Level' },
                { value: 'Real', label: 'Client Impact' },
                { value: '100%', label: 'Ownership Culture' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm">
                  <div className="gradient-text-bright text-3xl font-bold">{s.value}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{s.label}</div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why Work Here */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Why Syntecho</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              What it's like to work here
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk) => (
              <div key={perk.title} className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${perk.color.replace(')', ' / 0.15)')}` }}
                >
                  <perk.icon className="h-5 w-5" style={{ color: perk.color }} />
                </div>
                <h3 className="text-base font-semibold text-foreground">{perk.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{perk.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="section-light py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
            Open Roles
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
            We don't always have open postings, but we're always interested in hearing from strong engineers and technical consultants. Send us a note.
          </p>
          <div className="mt-10 rounded-2xl border border-border/30 bg-white p-8 text-left" style={{ borderColor: 'oklch(0.9 0.01 285)' }}>
            <p className="text-sm font-semibold text-foreground mb-1">No open roles at this time</p>
            <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
              We hire selectively. If you're an experienced software engineer, AI developer, or ERP consultant and want to explore working together, reach out directly at{' '}
              <a href="mailto:hello@syntecho.com" className="text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                hello@syntecho.com
              </a>
              .
            </p>
          </div>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
            >
              Say Hello <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
