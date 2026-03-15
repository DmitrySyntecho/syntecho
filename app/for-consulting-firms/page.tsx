'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Metadata } from 'next'
import {
  ArrowRight, CheckCircle2, Users, TrendingUp, Zap, Shield,
  Briefcase, Code, Brain, BarChart3, Lock, Handshake, Award,
  Target, Lightbulb, GitBranch
} from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBgDark } from '@/components/decorative-bg-dark'

export const metadata: Metadata = {
  title: 'Partner With Syntheco - Consulting Firm Partnerships',
  description: 'White-label software engineering and AI automation services for consulting firms. Expand service offerings, deepen client relationships, and grow recurring revenue.',
  keywords: 'consulting firm partnerships, white-label software, software engineering partner, AI automation partner, business services',
  openGraph: {
    title: 'For Consulting Firms - Syntheco',
    description: 'Partnership opportunities for consulting firms to expand service offerings',
    type: 'website',
  },
}

/* ────────────────────────────────────────────
   PARTNER BENEFITS
   ──────────────────────────────────────────── */

const benefits = [
  {
    icon: TrendingUp,
    title: 'Expand Your Service Portfolio',
    description: 'Add premium software engineering and AI automation to your core consulting offerings without hiring engineers or building infrastructure.',
  },
  {
    icon: Users,
    title: 'Leverage Your Client Relationships',
    description: 'Identify software and automation needs within your existing client base and deepen relationships with high-value technical services.',
  },
  {
    icon: Zap,
    title: 'Increase Revenue Per Client',
    description: 'Implementation projects, ongoing support, and managed services create recurring revenue streams with higher margins.',
  },
  {
    icon: Shield,
    title: 'White-Label Solutions',
    description: 'We handle the technical delivery. Your team maintains the client relationship and brand presence.',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    description: 'Benefit from our experience with hundreds of implementations across industries and technologies.',
  },
  {
    icon: Handshake,
    title: 'Dedicated Partnership',
    description: 'A single point of contact, custom SLAs, and priority support ensure seamless collaboration and client success.',
  },
]

const partnershipModels = [
  {
    title: 'Referral Partnership',
    description: 'Refer clients directly to Syntecho and receive a commission on successful engagements.',
    color: 'oklch(0.72 0.15 195)',
    highlights: [
      '20-30% referral commission',
      'One-time referral fee or ongoing percentage',
      'Client maintains your relationship through handoff',
      'Minimal coordination required',
      'Great for consultants wanting passive income'
    ],
    best: 'Consultants with organic referral flow'
  },
  {
    title: 'Co-Delivery Partnership',
    description: 'We partner with your team on projects. You manage the client, we deliver the technical work.',
    color: 'oklch(0.58 0.23 290)',
    highlights: [
      'Your team owns client relationship',
      'We handle all technical delivery',
      'Revenue split based on scope (typically 60/40)',
      'Joint success metrics and accountability',
      'Your firm brands the engagement'
    ],
    best: 'Consulting firms wanting to white-label software services'
  },
  {
    title: 'Embedded Team Model',
    description: 'We embed engineers with your firm for extended engagements (3-12 months).',
    color: 'oklch(0.72 0.19 145)',
    highlights: [
      'Dedicated engineers work alongside your team',
      'Your processes and brand throughout',
      'Fixed monthly retainer + variable costs',
      'Your firm retains full client ownership',
      'Scales up or down based on demand'
    ],
    best: 'Larger consulting firms with consistent demand'
  },
  {
    title: 'Strategic Alliance',
    description: 'Multi-year partnership for joint go-to-market and integrated service offerings.',
    color: 'oklch(0.75 0.18 60)',
    highlights: [
      'Branded joint offerings',
      'Co-marketing initiatives',
      'Priority resource allocation',
      'Competitive pricing structure',
      'Shared growth targets'
    ],
    best: 'Enterprise consulting firms ready to scale tech services'
  },
]

const successStories = [
  {
    firm: 'Mid-Market Consulting Firm',
    challenge: 'Consultants were losing clients who needed software beyond strategy work.',
    solution: 'Established referral partnership with commission structure.',
    result: '$500k+ in referred revenue in first year, new recurring support revenue stream.',
  },
  {
    firm: 'Professional Services Network',
    challenge: 'Clients needed CRM and automation—consultants had no technical capability.',
    solution: 'Co-delivery model where Syntecho embedded engineers on 3 concurrent projects.',
    result: 'Closed $2M+ pipeline, added 3 full-time client relationships, improved retention 40%.',
  },
  {
    firm: 'Strategy & Ops Consultancy',
    challenge: 'Wanted to offer custom software to clients but didn't want to hire engineers.',
    solution: 'White-label co-delivery: Syntecho builds, their firm brands and owns client.',
    result: 'Launched new service line, 15+ annual engagements, 25% margin improvement.',
  },
]

function PartnershipModelCard({ model }: { model: typeof partnershipModels[number] }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className="group relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300"
      style={{
        borderColor: expanded ? `${model.color}50` : undefined,
        backgroundColor: expanded ? `${model.color}05` : undefined,
      }}
    >
      {/* Accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: model.color }}
      />

      <div className="p-8">
        <h3 className="text-2xl font-bold text-foreground">{model.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70">
          {model.description}
        </p>

        {/* Badge */}
        <div className="mt-4 inline-flex rounded-full border border-border/30 px-3 py-1 text-xs font-medium text-foreground/60">
          Best for: <span className="ml-1" style={{ color: model.color }}>{model.best}</span>
        </div>

        {/* Highlights */}
        <div className="mt-6 space-y-3">
          {model.highlights.map((highlight, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" style={{ color: model.color }} />
              <span className="text-sm text-foreground/80">{highlight}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-6 inline-flex items-center gap-2 rounded-lg font-medium text-sm py-2 px-4 transition-all"
          style={{
            color: model.color,
            backgroundColor: `${model.color}15`,
            border: `1px solid ${model.color}30`
          }}
        >
          {expanded ? 'Show Less' : 'Learn More'} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default function ForConsultingFirmsPage() {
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Partnership</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Add software engineering to your{' '}
              <span className="gradient-text">consulting portfolio</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Synthesize is a dedicated technical partner for consulting firms. White-label our capabilities,
              deepen client relationships, and unlock new revenue streams without building engineering teams.
            </p>
          </FadeIn>

          <FadeIn delay={100} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#partnership-models"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Explore Partnership Models <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact?type=partnership"
              className="inline-flex items-center gap-2 rounded-xl border border-border/50 px-7 py-3.5 text-sm font-semibold text-foreground transition-all hover:bg-card/50"
            >
              Schedule a Conversation <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="relative py-24">
        <DecorativeBgDark variant="workflows" opacity={0.2} />

        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
              Why Partner With Syntecho?
            </h2>
            <p className="mx-auto max-w-2xl text-foreground/60 text-lg">
              We handle the technical complexity. You manage the relationship and deliver value.
            </p>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <FadeIn key={benefit.title} delay={index * 80}>
                <div className="group flex flex-col rounded-xl border border-border/30 bg-card/50 p-6 transition-all hover:border-primary/50 hover:bg-card/80">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 ring-1 ring-primary/20">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg">{benefit.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">
                    {benefit.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Models */}
      <section className="relative py-24" id="partnership-models">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
              Partnership Models
            </h2>
            <p className="mx-auto max-w-2xl text-foreground/60 text-lg">
              Choose the model that fits your firm's size, capacity, and growth plans.
            </p>
          </FadeIn>

          <div className="grid gap-8 lg:grid-cols-2">
            {partnershipModels.map((model, index) => (
              <FadeIn key={model.title} delay={index * 80}>
                <PartnershipModelCard model={model} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="relative py-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
              Success Stories
            </h2>
            <p className="mx-auto max-w-2xl text-foreground/60 text-lg">
              Consulting firms are growing revenue and strengthening client relationships with Syntecho partnerships.
            </p>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-3">
            {successStories.map((story, index) => (
              <FadeIn key={index} delay={index * 80}>
                <div className="rounded-xl border border-border/30 bg-card/50 p-8 backdrop-blur-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="h-5 w-5 text-primary" />
                    <h3 className="font-bold text-foreground text-lg">{story.firm}</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-1">
                        Challenge
                      </p>
                      <p className="text-sm text-foreground/80">{story.challenge}</p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-1">
                        Solution
                      </p>
                      <p className="text-sm text-foreground/80">{story.solution}</p>
                    </div>

                    <div className="pt-4 border-t border-border/30">
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                        Result
                      </p>
                      <p className="text-sm text-foreground/80">{story.result}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-24">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
              How the Partnership Works
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {[
              {
                step: '01',
                title: 'Initial Discovery',
                description: 'We learn about your firm, client base, and service gaps. You understand our capabilities and partnership options.',
              },
              {
                step: '02',
                title: 'Define the Model',
                description: 'Together we choose the right partnership structure—referral, co-delivery, embedded team, or strategic alliance.',
              },
              {
                step: '03',
                title: 'Formalize Terms',
                description: 'We establish SLAs, pricing, commission structures, and operating procedures in a clear partnership agreement.',
              },
              {
                step: '04',
                title: 'Launch & Grow',
                description: 'You introduce clients or projects, we deliver excellence, and both firms grow revenue and reputation.',
              },
              {
                step: '05',
                title: 'Ongoing Support',
                description: 'Dedicated partnership manager, regular check-ins, performance reviews, and continuous optimization.',
              },
            ].map((item, index) => (
              <FadeIn key={index} delay={index * 80}>
                <div className="flex gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 ring-1 ring-primary/20">
                    <span className="text-sm font-bold text-primary">{item.step}</span>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="font-bold text-foreground text-lg">{item.title}</h3>
                    <p className="mt-1 text-sm text-foreground/70">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* What We'll Ask */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
              What We Look For in Partners
            </h2>
            <p className="mx-auto max-w-2xl text-foreground/60 text-lg">
              We're selective about partnerships to ensure mutual success and alignment.
            </p>
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Users,
                title: 'Client-Centric Culture',
                description: 'Firms that prioritize client success and long-term relationships over short-term revenue.',
              },
              {
                icon: Handshake,
                title: 'Professionalism',
                description: 'Credible, professional consulting practices with established client bases and track records.',
              },
              {
                icon: TrendingUp,
                title: 'Growth Mindset',
                description: 'Partners ready to invest in expanding service offerings and exploring new revenue streams.',
              },
              {
                icon: Lock,
                title: 'Trust & Transparency',
                description: 'Open communication, clear expectations, and a commitment to honest partnership discussions.',
              },
              {
                icon: Code,
                title: 'Technical Compatibility',
                description: 'Understanding that software projects require proper timelines, budgets, and realistic scoping.',
              },
              {
                icon: Brain,
                title: 'Strategic Alignment',
                description: 'Partners whose service offerings and client base complement Syntecho's capabilities.',
              },
            ].map((item, index) => (
              <FadeIn key={index} delay={index * 80}>
                <div className="flex flex-col rounded-xl border border-border/30 bg-card/50 p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/20">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-foreground/70">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
              Partnership FAQ
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {[
              {
                q: 'How quickly can we start a partnership?',
                a: 'Once we\'ve discussed the model and signed an agreement, we can begin within 1-2 weeks. For referral models, it\'s immediate.',
              },
              {
                q: 'What if we just want to test it out with one project?',
                a: 'Great idea. We can structure a pilot engagement with a smaller scope to ensure fit before committing long-term.',
              },
              {
                q: 'Do we need to change our client agreements?',
                a: 'Depends on the model. In co-delivery or white-label partnerships, we typically work under your agreements. We can advise on the best approach.',
              },
              {
                q: 'How do we handle project disputes or issues?',
                a: 'Clear SLAs, a partnership manager, and defined escalation procedures ensure fast resolution. We prioritize partner success.',
              },
              {
                q: 'Can we start with one model and switch later?',
                a: 'Absolutely. As your firm grows, we can evolve the partnership to a model that better fits your scale and capacity.',
              },
            ].map((faq, index) => (
              <FadeIn key={index} delay={index * 50}>
                <details className="group rounded-lg border border-border/30 bg-card/50 p-6 transition-all hover:border-primary/30">
                  <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                    {faq.q}
                    <ArrowRight className="h-4 w-4 transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="mt-4 text-sm text-foreground/70">{faq.a}</p>
                </details>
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
            <div className="rounded-2xl border border-primary/30 bg-card/50 p-12 backdrop-blur-sm">
              <Briefcase className="h-8 w-8 mx-auto mb-4 text-primary" />
              <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
                Ready to Explore Partnerships?
              </h2>
              <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground mb-8">
                Let's have a conversation about how Syntecho can help your firm expand service offerings,
                deepen client relationships, and drive revenue growth.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact?type=partnership"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
                >
                  Start a Conversation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/assessment"
                  className="inline-flex items-center gap-2 rounded-xl border border-border/50 px-7 py-3.5 text-sm font-semibold text-foreground transition-all hover:bg-card/50"
                >
                  Get More Information <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
