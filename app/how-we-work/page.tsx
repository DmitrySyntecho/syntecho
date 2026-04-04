import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Route, Search, Rocket, Headphones } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/how-we-work',
  },
  title: 'How We Work | Our Software Development Process | Syntecho',
  description: 'Our delivery model, discovery process, build methodology, and ongoing support. Transparent, structured, and built to reduce risk.',
}

const phases = [
  {
    step: '01',
    icon: Route,
    title: 'Delivery Model',
    description: 'We operate as a dedicated engineering partner, not a body shop. Every engagement is structured around outcomes with clear ownership, weekly cadences, and defined milestones.',
    highlights: ['Outcome-based delivery', 'Weekly cadences', 'Defined milestones', 'Single point of contact'],
    href: '/how-we-work/delivery-model',
    color: 'oklch(0.72 0.15 195)',
  },
  {
    step: '02',
    icon: Search,
    title: 'Discovery & Architecture',
    description: 'Before writing a line of code, we map your systems, audit your data flows, and architect the right solution. This phase eliminates guesswork and sets the foundation.',
    highlights: ['Systems audit', 'Data flow mapping', 'Architecture design', 'Technical spec'],
    href: '/how-we-work/discovery-architecture',
    color: 'oklch(0.58 0.23 290)',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Build, QA & Launch',
    description: 'We build in sprints with continuous demo cycles. QA is baked in from day one -- automated tests, staging environments, and user acceptance testing before anything goes live.',
    highlights: ['Sprint-based builds', 'Continuous demos', 'Automated QA', 'Staged deployment'],
    href: '/how-we-work/build-launch',
    color: 'oklch(0.72 0.19 145)',
  },
  {
    step: '04',
    icon: Headphones,
    title: 'Support & SLAs',
    description: 'After launch, we don\'t disappear. We offer managed support with clear SLAs, system monitoring, and ongoing optimization to keep your platform performing.',
    highlights: ['Managed support', 'SLA-backed response', 'System monitoring', 'Ongoing optimization'],
    href: '/how-we-work/support-slas',
    color: 'oklch(0.75 0.18 60)',
  },
]

export default function HowWeWorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">How We Work</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              A Process Built to{' '}
              <span className="gradient-text">Reduce Risk</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              Transparency, structure, and accountability at every phase. From discovery to
              ongoing support, you always know what&apos;s happening and what&apos;s next.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Phases */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative space-y-8">
            {/* Timeline line */}
            <div className="absolute top-0 bottom-0 left-[27px] hidden w-px bg-border/50 lg:block" />

            {phases.map((phase, index) => (
              <FadeIn key={phase.title} delay={index * 100}>
                <Link
                  href={phase.href}
                  className="card-glow group relative flex flex-col gap-6 rounded-2xl border border-border/50 bg-card p-8 lg:ml-16 lg:flex-row lg:items-start lg:gap-8"
                >
                  {/* Step number */}
                  <div className="absolute -left-[27px] top-10 hidden lg:block">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-full ring-4 ring-background"
                      style={{ backgroundColor: phase.color }}
                    >
                      <span className="text-sm font-bold text-background">{phase.step}</span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="mb-3 flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
                        style={{ backgroundColor: `${phase.color.replace(')', ' / 0.15)')}` }}
                      >
                        <phase.icon className="h-5 w-5" style={{ color: phase.color }} />
                      </div>
                      <h2 className="text-xl font-bold text-foreground">{phase.title}</h2>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/60">{phase.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {phase.highlights.map((h) => (
                        <span key={h} className="rounded-lg border border-border/50 bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100 lg:mt-2">
                    Details <ArrowRight className="h-4 w-4" />
                  </div>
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
              Ready to start?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              Every engagement starts with a free assessment. We&apos;ll evaluate your current systems
              and give you a clear path forward.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/tools/ai-readiness-assessment"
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
