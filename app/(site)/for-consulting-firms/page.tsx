'use client'

import { useState } from 'react'
import {
  ArrowRight, Check, Users, TrendingUp, Zap, Shield, Award, Handshake,
} from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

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
    challenge: "Wanted to offer custom software to clients but didn't want to hire engineers.",
    solution: 'White-label co-delivery: Syntecho builds, their firm brands and owns client.',
    result: 'Launched new service line, 15+ annual engagements, 25% margin improvement.',
  },
]

function PartnershipModelCard({ model }: { model: typeof partnershipModels[number] }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className="rd-card rd-card-light flex h-full flex-col gap-6 p-7 md:p-8"
      style={expanded ? { boxShadow: '0 0 0 1px var(--rd-accent) inset' } : undefined}
    >
      <div className="flex flex-col gap-3">
        <h3 className="rd-h3">{model.title}</h3>
        <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
          {model.description}
        </p>
      </div>

      <div className="self-start rounded-[10px] px-3 py-1.5 text-[13px]" style={{ background: 'var(--rd-paper)', color: 'var(--rd-text-2)' }}>
        Best for: <span className="ml-1 font-medium" style={{ color: 'var(--rd-accent)' }}>{model.best}</span>
      </div>

      <ul className="flex flex-col">
        {model.highlights.map((highlight, idx) => (
          <li key={idx} className="flex items-start gap-3 border-b py-3 text-[15px] leading-snug" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text)' }}>
            <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-accent)' }} />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <button type="button" onClick={() => setExpanded(!expanded)} className="rd-btn rd-btn-outline rd-btn-sm mt-auto self-start">
        {expanded ? 'Show Less' : 'Learn More'} <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  )
}

export default function ForConsultingFirmsPage() {
  return (
    <>
      <PageHero
        kicker="Partnership"
        title={
          <>
            Add software engineering to your{' '}
            <span style={{ color: 'var(--rd-accent-soft)' }}>consulting portfolio</span>
          </>
        }
        description="Synthesize is a dedicated technical partner for consulting firms. White-label our capabilities, deepen client relationships, and unlock new revenue streams without building engineering teams."
        cta={{ label: 'Explore Partnership Models', href: '#partnership-models' }}
        secondary={{ label: 'Schedule a Conversation', href: '/contact?type=partnership', icon: <ArrowRight className="h-4 w-4" /> }}
      />

      <Section
        tone="white"
        kicker="Benefits"
        title="Why Partner With Syntecho?"
        lead="We handle the technical complexity. You manage the relationship and deliver value."
      >
        <FeatureGrid items={benefits.map((b) => ({ title: b.title, description: b.description }))} />
      </Section>

      <Section
        id="partnership-models"
        tone="paper"
        kicker="Models"
        title="Partnership Models"
        lead="Choose the model that fits your firm's size, capacity, and growth plans."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {partnershipModels.map((model, index) => (
            <Reveal key={model.title} from={index % 2 === 0 ? 'left' : 'right'} delay={Math.floor(index / 2) * 0.08}>
              <PartnershipModelCard model={model} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        tone="dark"
        kicker="Results"
        title="Success Stories"
        lead="Consulting firms are growing revenue and strengthening client relationships with Syntecho partnerships."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {successStories.map((story, index) => (
            <Reveal key={index} from={index === 0 ? 'left' : index === 2 ? 'right' : 'up'}>
              <div className="rd-card rd-card-dark flex h-full flex-col gap-5 p-7">
                <h3 className="rd-h3 text-white">{story.firm}</h3>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                    Challenge
                  </p>
                  <p className="text-[15px] leading-relaxed" style={{ color: 'var(--rd-on-dark-2)' }}>
                    {story.challenge}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                    Solution
                  </p>
                  <p className="text-[15px] leading-relaxed" style={{ color: 'var(--rd-on-dark-2)' }}>
                    {story.solution}
                  </p>
                </div>
                <div className="mt-auto flex flex-col gap-1 border-t pt-5" style={{ borderColor: 'var(--rd-line-dark)' }}>
                  <p className="font-mono text-[12px]" style={{ color: 'var(--rd-accent-soft)' }}>
                    Result
                  </p>
                  <p className="text-[15px] leading-relaxed text-white">{story.result}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="white" kicker="Process" title="How the Partnership Works">
        <Steps
          dark={false}
          items={[
            {
              title: 'Initial Discovery',
              description: 'We learn about your firm, client base, and service gaps. You understand our capabilities and partnership options.',
            },
            {
              title: 'Define the Model',
              description: 'Together we choose the right partnership structure—referral, co-delivery, embedded team, or strategic alliance.',
            },
            {
              title: 'Formalize Terms',
              description: 'We establish SLAs, pricing, commission structures, and operating procedures in a clear partnership agreement.',
            },
            {
              title: 'Launch & Grow',
              description: 'You introduce clients or projects, we deliver excellence, and both firms grow revenue and reputation.',
            },
            {
              title: 'Ongoing Support',
              description: 'Dedicated partnership manager, regular check-ins, performance reviews, and continuous optimization.',
            },
          ]}
        />
      </Section>

      <Section
        tone="paper"
        kicker="Fit"
        title="What We Look For in Partners"
        lead="We're selective about partnerships to ensure mutual success and alignment."
      >
        <FeatureGrid
          items={[
            {
              title: 'Client-Centric Culture',
              description: 'Firms that prioritize client success and long-term relationships over short-term revenue.',
            },
            {
              title: 'Professionalism',
              description: 'Credible, professional consulting practices with established client bases and track records.',
            },
            {
              title: 'Growth Mindset',
              description: 'Partners ready to invest in expanding service offerings and exploring new revenue streams.',
            },
            {
              title: 'Trust & Transparency',
              description: 'Open communication, clear expectations, and a commitment to honest partnership discussions.',
            },
            {
              title: 'Technical Compatibility',
              description: 'Understanding that software projects require proper timelines, budgets, and realistic scoping.',
            },
            {
              title: 'Strategic Alignment',
              description: "Partners whose service offerings and client base complement Syntecho's capabilities.",
            },
          ]}
        />
      </Section>

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">Partnership FAQ</h2>
          </Reveal>
          <FaqList
            schema={false}
            items={[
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
            ]}
          />
        </div>
      </section>

      <CtaBand
        title="Ready to Explore Partnerships?"
        text="Let's have a conversation about how Syntecho can help your firm expand service offerings, deepen client relationships, and drive revenue growth."
        action={<CtaLink href="/contact?type=partnership">Start a Conversation</CtaLink>}
        secondary={{ label: 'Get More Information', href: '/tools/ai-readiness-assessment' }}
      />
    </>
  )
}
