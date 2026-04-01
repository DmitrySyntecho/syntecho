import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowRight, Check, Route, Search, Rocket, Headphones } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

type PhaseData = {
  icon: typeof Route
  title: string
  subtitle: string
  description: string
  details: { title: string; description: string }[]
  deliverables: string[]
}

const phasesData: Record<string, PhaseData> = {
  'delivery-model': {
    icon: Route,
    title: 'Delivery Model',
    subtitle: 'Structured, transparent, outcome-driven',
    description: 'We operate as a dedicated engineering partner embedded in your workflow. Every engagement has clear ownership, weekly cadences, and defined milestones. You always know what\'s happening and what\'s next.',
    details: [
      { title: 'Dedicated Team', description: 'Every project gets a named team: project manager, lead engineer, and domain specialists. No rotating resources or anonymous developers.' },
      { title: 'Weekly Cadence', description: 'Weekly status calls, shared project board, and async updates. You see progress in real-time, not just at milestone reviews.' },
      { title: 'Outcome-Based Milestones', description: 'We don\'t bill by the hour. Engagements are structured around deliverable milestones with clear acceptance criteria.' },
      { title: 'Direct Communication', description: 'Slack or email direct to your project manager and engineering lead. No layers, no ticketing systems, no waiting in queue.' },
    ],
    deliverables: ['Named team & single point of contact', 'Weekly status reports', 'Shared project board access', 'Milestone-based billing', 'Real-time progress visibility', 'Direct Slack/email access to team'],
  },
  'discovery-architecture': {
    icon: Search,
    title: 'Discovery & Architecture',
    subtitle: 'Map systems, define scope, architect the solution',
    description: 'Before writing code, we invest in understanding your business, auditing your systems, and designing the right architecture. This phase eliminates guesswork and prevents expensive rework.',
    details: [
      { title: 'Systems Audit', description: 'We map every tool, integration, and data flow in your current stack. We identify bottlenecks, redundancies, and risks.' },
      { title: 'Requirements Workshop', description: 'Collaborative sessions with your team to define goals, user stories, and success criteria. We align on what matters most.' },
      { title: 'Architecture Design', description: 'Technical architecture document covering system design, data models, integration points, security, and scalability approach.' },
      { title: 'Technical Specification', description: 'Detailed spec with scope, timeline, milestones, and team plan. This becomes the contract for the build phase.' },
    ],
    deliverables: ['Current state systems map', 'Gap analysis report', 'User stories & requirements', 'Architecture design document', 'Technical specification', 'Timeline & milestone plan'],
  },
  'build-launch': {
    icon: Rocket,
    title: 'Build, QA & Launch',
    subtitle: 'Sprint-based development with baked-in quality',
    description: 'We build in 2-week sprints with continuous demo cycles. QA is not a phase at the end -- it\'s integrated from day one with automated tests, staging environments, and user acceptance testing.',
    details: [
      { title: 'Sprint-Based Development', description: '2-week sprints with demo at the end of each. You see working software every two weeks and provide feedback in real-time.' },
      { title: 'Continuous Integration', description: 'Automated builds, tests, and deployments. Every code change is tested before merge. No surprises at launch.' },
      { title: 'Staging Environment', description: 'Full staging environment mirroring production. Test with real data, validate integrations, and sign off before go-live.' },
      { title: 'Launch Playbook', description: 'Structured launch plan with rollback procedures, monitoring setup, and team training. No big-bang deployments.' },
    ],
    deliverables: ['Sprint demo recordings', 'Automated test suite', 'Staging environment', 'User acceptance testing', 'Launch playbook & checklist', 'Team training documentation'],
  },
  'support-slas': {
    icon: Headphones,
    title: 'Support & SLAs',
    subtitle: 'We stay engaged after launch',
    description: 'After launch, we don\'t disappear. Every project includes 30 days of post-launch support, and we offer ongoing managed support with clear SLAs for teams that need it.',
    details: [
      { title: '30-Day Post-Launch', description: 'Every project includes 30 days of bug fixes and support at no additional cost. We stand behind what we ship.' },
      { title: 'Managed Support Plans', description: 'Monthly retainer packages with guaranteed response times, proactive monitoring, and priority access to our engineering team.' },
      { title: 'System Monitoring', description: 'Uptime monitoring, performance tracking, error logging, and automated alerts. We catch issues before your users do.' },
      { title: 'Continuous Optimization', description: 'Ongoing improvements based on usage data, user feedback, and evolving business needs. Your system gets better over time.' },
    ],
    deliverables: ['30-day post-launch support', 'SLA-backed response times', 'Uptime & performance monitoring', 'Monthly system health reports', 'Priority engineering access', 'Quarterly optimization reviews'],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const data = phasesData[slug]
  if (!data) return { title: 'Not Found' }
  return {
    title: `${data.title} - How We Work - Syntecho`,
    description: data.description,
  }
}

export function generateStaticParams() {
  return Object.keys(phasesData).map((slug) => ({ slug }))
}

export default async function HowWeWorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = phasesData[slug]
  if (!data) notFound()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6">
          <FadeIn>
            <Link href="/how-we-work" className="inline-flex items-center gap-1.5 text-sm text-foreground/50 transition-colors hover:text-primary">
              <ArrowRight className="h-3.5 w-3.5 rotate-180" /> How We Work
            </Link>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              {data.title}
            </h1>
            <p className="mt-4 text-xl font-medium text-primary">{data.subtitle}</p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/60">
              {data.description}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Details */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {data.details.map((detail, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{detail.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/60">{detail.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="relative py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6">
          <FadeIn>
            <div className="text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">What You Get</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                Deliverables
              </h2>
            </div>
          </FadeIn>
          <div className="mt-10 space-y-3">
            {data.deliverables.map((item, i) => (
              <FadeIn key={i} delay={i * 60}>
                <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground/70">{item}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              Book a call and we&apos;ll walk you through how our process works for your specific situation.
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
