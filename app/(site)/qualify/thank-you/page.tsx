'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowRight, Calendar, Check, CheckCircle, Lock, Clock, DollarSign, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { formatCurrency, getCategoryLabel, LeadScoreCategory } from '@/lib/lead-scoring'
import { EstimatorTeaser } from '@/components/estimator/estimator-teaser'

const formConfigs: { [key: string]: any } = {
  'home-qualification': {
    headline: 'Thanks — Your Answers Helped Us Understand What You Need',
    message: 'Based on your responses, the best next step is a free strategy call with our team. This gives us a chance to review your goals, current systems, workflow challenges, and the best path forward based on what you need.',
    bullets: [
      'Review your current setup and operational workflows',
      'Identify system and workflow bottlenecks',
      'Discuss the best-fit solution path for your business',
      'Outline practical next steps for implementation',
    ],
    urgency: 'Your strategy call is available right now while your project details are still fresh. Choose a time now to continue.',
  },
  'custom-software-qualification': {
    headline: "Thanks — We're Ready to Design Your Solution",
    message: "Based on your requirements, our team is ready for a focused strategy call. We'll discuss your specific needs, system integration challenges, and chart the most practical path forward.",
    bullets: [
      'Review your custom software requirements',
      'Discuss system architecture and integration strategy',
      'Clarify implementation timeline and phases',
      'Outline investment and resource requirements',
    ],
    urgency: 'Your call slot is open now. Booking immediately ensures we dive deep while your requirements are top of mind.',
  },
  'odoo-integration-qualification': {
    headline: "Thanks — We're Ready to Plan Your Integration",
    message: "Your Odoo integration strategy call is next. We'll design how your systems connect, how data flows, and the most practical path to implementation.",
    bullets: [
      'Map clean data flow between Odoo and your systems',
      'Design your integration approach (APIs, middleware, custom)',
      'Plan implementation phases and timeline',
      'Review cost and resource requirements',
    ],
    urgency: 'Your strategy session is available now. Scheduling today keeps momentum on your project.',
  },
  'ai-automation-qualification': {
    headline: "Thanks — We're Ready to Identify Your Automation Opportunities",
    message: "Your AI automation strategy call is ready. We'll pinpoint high-impact processes, discuss realistic benefits, and design your automation roadmap.",
    bullets: [
      'Identify high-impact processes to automate first',
      'Discuss realistic impact and time savings',
      'Plan integration with your existing systems',
      'Design implementation approach and investment',
    ],
    urgency: "Book your call now while your workflow challenges are clear. Let's move fast on automation opportunities.",
  },
  'api-integration-qualification': {
    headline: "Thanks — We're Ready to Connect Your Systems",
    message: "Your API integration strategy call is next. We'll design how your business systems connect, how data flows, and the most practical implementation approach.",
    bullets: [
      'Design clean data flow between your systems',
      'Plan automated workflows across platforms',
      'Discuss real-time reporting and visibility',
      'Chart your integration strategy and timeline',
    ],
    urgency: 'Your call slot is open now. Booking today ensures we solve your integration challenges quickly.',
  },
  'custom-application': {
    headline: "Thanks — Let's Design Your Custom Application",
    message: "Based on your workflow needs, our team is ready to design an application that works around how your business actually operates. We'll discuss requirements, scope, and the best implementation approach.",
    bullets: [
      'Map your workflow and operational requirements',
      'Define application scope and key features',
      'Plan integration with your existing systems',
      'Outline implementation phases and timeline',
      'Review investment and resource requirements',
    ],
    urgency: 'Your application strategy session is available now. Booking today keeps momentum while your needs are fresh.',
  },
  'portal-development': {
    headline: "Thanks — Let's Design Your Custom Portal",
    message: "Based on your user types and workflows, our team is ready to design a portal that centralizes communication, approvals, document management, and self-service access. We'll discuss your specific needs and implementation approach.",
    bullets: [
      'Map your user types and portal workflows',
      'Define portal features and integrations',
      'Plan role-based access and permissions',
      'Outline implementation phases and timeline',
      'Discuss security, scalability, and user adoption',
    ],
    urgency: "Your portal strategy call is available now. Booking today ensures we capture all requirements while they're top of mind.",
  },
  'ai-automation': {
    headline: "Thanks — Let's Identify Your Automation Opportunities",
    message: "Based on your workflow needs, our team is ready to design practical automation that reduces manual work, improves speed, and makes operations more consistent. We'll discuss real opportunities tied to your systems and business outcomes.",
    bullets: [
      'Map your current workflows and pain points',
      'Pinpoint high-impact automation opportunities',
      'Discuss AI vs rules-based automation approaches',
      'Plan integration with your existing systems',
      'Outline implementation phases and business impact',
    ],
    urgency: 'Your automation strategy call is available now. Booking today keeps momentum while your workflow challenges are clear.',
  },
}

function FormThankYouInner() {
  const searchParams = useSearchParams()
  const formType = searchParams.get('type') || 'home-qualification'
  const email = searchParams.get('email') || ''
  
  // Lead scoring data
  const score = searchParams.get('score')
  const category = (searchParams.get('category') || 'medium') as LeadScoreCategory
  const rangeMin = searchParams.get('rangeMin')
  const rangeMax = searchParams.get('rangeMax')
  
  const hasScoreData = score && rangeMin && rangeMax

  const config = formConfigs[formType] || formConfigs['home-qualification']

  return (
    <main>
      <section className="rd rd-dark relative overflow-hidden">
        <div className="rd-container relative flex flex-col items-center gap-6 pt-[124px] pb-16 text-center md:pt-[148px] md:pb-24">
          <span className="rd-icon rd-in" style={{ width: 64, height: 64 }}>
            <CheckCircle size={30} strokeWidth={1.5} style={{ color: 'var(--rd-signal)' }} />
          </span>

          <h1 className="rd-h1 rd-in max-w-[880px] text-white" style={{ ['--d' as string]: '0.1s' }}>
            {config.headline}
          </h1>

          <p className="rd-lead rd-in max-w-[680px]" style={{ ['--d' as string]: '0.18s', color: 'var(--rd-on-dark-2)' }}>
            {config.message}
          </p>
        </div>
      </section>

      <section className="rd rd-paper py-20 md:py-24">
        <div className="rd-container flex max-w-[800px] flex-col gap-6">
          {/* Estimated Project Range Card */}
          {hasScoreData && (
            <div className="rd-card rd-card-light flex flex-col items-center gap-3 p-6 text-center md:p-8">
              <div className="flex items-center justify-center gap-2" style={{ color: 'var(--rd-text-3)' }}>
                <DollarSign size={16} style={{ color: 'var(--rd-accent)' }} />
                <h2 className="font-mono text-[12px] font-normal">Estimated Project Investment</h2>
              </div>

              <div className="text-[36px] font-medium leading-none tracking-[-0.03em] md:text-[44px]" style={{ color: 'var(--rd-text)' }}>
                {formatCurrency(Number(rangeMin))} - {formatCurrency(Number(rangeMax))}
              </div>

              <div className="flex items-center justify-center gap-2">
                <TrendingUp size={16} style={{ color: 'var(--rd-accent)' }} />
                <span className="text-[14px] font-medium" style={{ color: 'var(--rd-accent)' }}>
                  {getCategoryLabel(category)}
                </span>
              </div>

              <p className="max-w-md text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
                This is a preliminary estimate based on your responses. Final scope and investment will be refined during your strategy call.
              </p>
            </div>
          )}

          {/* What We'll Cover Section */}
          <div className="rd-card rd-card-light flex flex-col gap-4 p-6 md:p-10">
            <h2 className="rd-kicker font-normal">
              <span className="rd-shard" aria-hidden="true" />
              What We'll Cover
            </h2>
            <ul className="flex flex-col">
              {config.bullets.map((bullet: string, index: number) => (
                <li key={index} className="flex items-start gap-4 border-b py-4 text-[16px] leading-snug last:border-b-0" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text)' }}>
                  <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-accent)' }} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Urgency Block */}
          <div className="flex items-start gap-3 rounded-[16px] border p-6" style={{ borderColor: 'var(--rd-line)', background: 'rgba(124,58,237,0.05)' }}>
            <Clock size={18} className="mt-0.5 flex-none" style={{ color: 'var(--rd-accent)' }} />
            <p className="text-left text-[15px] leading-relaxed md:text-[16px]" style={{ color: 'var(--rd-text)' }}>
              {config.urgency}
            </p>
          </div>

          {/* CTA Section */}
          <div className="flex flex-col items-center gap-5 pt-4 text-center">
            <a
              href="https://app.iclosed.io/e/igorulasenka/systems-strategy-session"
              target="_blank"
              rel="noopener noreferrer"
              className="rd-btn rd-btn-primary w-full md:w-auto"
            >
              <Calendar size={18} />
              Book My Free Strategy Call
            </a>

            {/* Trust Text */}
            <p className="flex items-center justify-center gap-2 text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
              <Lock size={14} style={{ color: 'var(--rd-accent)' }} />
              No generic sales pitch — this is a focused strategy conversation
            </p>
            <p className="text-[14px] leading-relaxed" style={{ color: 'var(--rd-text-2)' }}>
              We'll discuss your goals, systems, and the right next step for your business.
              <br />
              Your information stays private and is only used for your request.
            </p>

            {/* Alternative Contact */}
            {email && (
              <div className="w-full rounded-[16px] border bg-white p-4" style={{ borderColor: 'var(--rd-line)' }}>
                <p className="text-[14px]" style={{ color: 'var(--rd-text-2)' }}>
                  We've sent confirmation details to <span className="font-medium" style={{ color: 'var(--rd-text)' }}>{email}</span>
                </p>
              </div>
            )}

            {/* Secondary CTA */}
            <Link href="/" className="inline-flex items-center gap-2 text-[14px] font-medium transition-colors hover:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text-2)' }}>
              Return to Site <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Estimator Teaser - Alternative Path */}
      {!hasScoreData && (
        <section className="rd rd-white py-20 md:py-24">
          <div className="rd-container flex max-w-[800px] flex-col gap-6">
            <p className="text-center text-[15px]" style={{ color: 'var(--rd-text-2)' }}>
              Want a quick estimate before your call?
            </p>
            <EstimatorTeaser
              variant="compact"
              headline="Get a Quick Cost Estimate"
              ctaText="Start Estimate"
            />
          </div>
        </section>
      )}

      {/* Hidden iClosed Calendar - loaded in background */}
      <script async src="https://app.iclosed.io/assets/widget.js" />
    </main>
  )
}

export default function FormThankYou() {
  return (
    <Suspense>
      <FormThankYouInner />
    </Suspense>
  )
}

