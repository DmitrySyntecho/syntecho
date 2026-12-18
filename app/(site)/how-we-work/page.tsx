import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight, Route, Search, Rocket, Headphones } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'How We Work | Our Software Development Process | Syntecho',
    description: 'Our delivery model, discovery process, build methodology, and ongoing support. Transparent, structured, and built to reduce risk.',
    url: '/how-we-work',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('How We Work | Our Software Development Process | Syntecho', '/how-we-work'),
  },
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
      <PageHero
        kicker="How We Work"
        title="A Process Built to Reduce Risk"
        description="Transparency, structure, and accountability at every phase. From discovery to ongoing support, you always know what's happening and what's next."
        bullets={[
          'Outcome-based delivery with clear milestones and ownership',
          'Sprint-based builds with continuous demo cycles',
          'Automated QA and staged deployments before every launch',
          'SLA-backed post-launch support and system monitoring',
        ]}
        cta={{ label: 'Book a Discovery Call', href: '/contact' }}
        secondary={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
        scene="how-we-work"
        asideBelow={
          <dl className="hidden grid-cols-2 gap-3 lg:grid">
            {[
              { value: '4 Phases', label: 'Structured Process' },
              { value: '2-Week', label: 'Sprint Cycles' },
              { value: '100%', label: 'Code Ownership' },
              { value: 'SLA-Backed', label: 'Post-Launch Support' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1 rounded-[16px] p-5" style={{ boxShadow: '0 0 0 1px var(--rd-line-dark) inset' }}>
                <dt className="order-2 text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  {s.label}
                </dt>
                <dd className="order-1 text-[28px] font-medium leading-none tracking-[-0.03em] text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Section tone="white">
        <Reveal from="up" stagger={0.1} as="ol" className="flex flex-col gap-4">
          {phases.map((phase) => (
            <li key={phase.title} data-reveal-item>
              <Link href={phase.href} className="rd-card rd-card-light group grid gap-6 p-6 md:grid-cols-[96px_minmax(0,1fr)_auto] md:gap-8 md:p-8">
                <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent)' }}>
                  {phase.step}
                </span>
                <div className="flex flex-col gap-3">
                  <h2 className="rd-h3 transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{phase.title}</h2>
                  <p className="rd-body max-w-[680px]" style={{ color: 'var(--rd-text-2)' }}>
                    {phase.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {phase.highlights.map((h) => (
                      <span key={h} className="rounded-[10px] px-3 py-1.5 text-[13px] font-medium" style={{ background: 'var(--rd-paper)', color: 'var(--rd-text-2)' }}>
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="flex items-center gap-1.5 self-start text-[14px] font-medium" style={{ color: 'var(--rd-accent)' }}>
                  Details <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </Reveal>
      </Section>

      <CtaBand
        title="Ready to start?"
        text="Every engagement starts with a free assessment. We'll evaluate your current systems and give you a clear path forward."
        action={<CtaLink href="/contact">Book a Call</CtaLink>}
        secondary={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
      />
    </>
  )
}
