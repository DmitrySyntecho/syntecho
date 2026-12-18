import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, Route, Search, Rocket, Headphones } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { ogImage } from '@/lib/og'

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
    openGraph: {
      title: `${data.title} - How We Work - Syntecho`,
      description: data.description,
      type: 'website',
      siteName: 'Syntecho',
      images: ogImage(data.title, `/how-we-work/${slug}`),
    },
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
      <PageHero
        kicker={
          <Link href="/how-we-work" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> How We Work
          </Link>
        }
        title={data.title}
        description={
          <div className="flex flex-col gap-4">
            <p className="text-[20px] font-medium" style={{ color: 'var(--rd-accent-soft)' }}>
              {data.subtitle}
            </p>
            <p>{data.description}</p>
          </div>
        }
        scene="how-we-work"
      />

      <Section tone="white">
        <FeatureGrid cols={2} items={data.details.map((d) => ({ title: d.title, description: d.description }))} />
      </Section>

      <Section tone="paper" kicker="What You Get" title="Deliverables">
        <CheckList items={data.deliverables} />
      </Section>

      <CtaBand
        title="Ready to get started?"
        text="Book a call and we'll walk you through how our process works for your specific situation."
        action={<CtaLink href="/contact">Book a Call</CtaLink>}
        secondary={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
      />
    </>
  )
}
