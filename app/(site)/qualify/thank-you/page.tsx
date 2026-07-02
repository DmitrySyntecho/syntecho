'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowRight, Calendar, CheckCircle, Lock, Clock, DollarSign, TrendingUp } from 'lucide-react'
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
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Success Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* Animated background circle */}
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl animate-pulse" />
            {/* Icon container */}
            <div className="relative p-5 rounded-full bg-primary/5 border border-primary/20 backdrop-blur-sm">
              <CheckCircle size={48} className="text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center mb-12">
          {/* Headline */}
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
            {config.headline}
          </h1>

          {/* Body Message */}
          <p className="text-lg text-foreground/70 mb-10 text-balance leading-relaxed max-w-2xl mx-auto">
            {config.message}
          </p>
          
          {/* Estimated Project Range Card */}
          {hasScoreData && (
            <div className="bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-6 md:p-8 mb-10">
              <div className="flex items-center justify-center gap-2 mb-4">
                <DollarSign size={20} className="text-primary" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/70">
                  Estimated Project Investment
                </h2>
              </div>
              
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                {formatCurrency(Number(rangeMin))} - {formatCurrency(Number(rangeMax))}
              </div>
              
              <div className="flex items-center justify-center gap-2 mb-4">
                <TrendingUp size={16} className="text-primary/70" />
                <span className="text-sm font-medium text-primary/90">
                  {getCategoryLabel(category)}
                </span>
              </div>
              
              <p className="text-xs text-foreground/50 max-w-md mx-auto">
                This is a preliminary estimate based on your responses. Final scope and investment will be refined during your strategy call.
              </p>
            </div>
          )}

          {/* What We'll Cover Section */}
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-8 md:p-10 mb-10">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/60 mb-6 text-left">
              What We'll Cover
            </h2>
            <div className="space-y-4">
              {config.bullets.map((bullet: string, index: number) => (
                <div key={index} className="flex gap-4 text-left">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/15 border border-primary/30">
                      <span className="text-xs font-semibold text-primary">✓</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground/80 font-medium">{bullet}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Urgency Block */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 md:p-8 mb-12">
            <div className="flex gap-3 items-start">
              <Clock size={20} className="text-primary flex-shrink-0 mt-0.5" />
              <p className="text-foreground/85 font-medium text-sm md:text-base text-left leading-relaxed">
                {config.urgency}
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mb-8">
            <a
              href="https://app.iclosed.io/e/igorulasenka/systems-strategy-session"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200 active:scale-95 shadow-lg hover:shadow-xl text-lg w-full md:w-auto"
            >
              <Calendar size={20} />
              Book My Free Strategy Call
            </a>
          </div>

          {/* Trust Text */}
          <div className="space-y-4 mb-10">
            <p className="text-xs text-foreground/50 flex items-center justify-center gap-2">
              <Lock size={14} className="text-primary/60" />
              No generic sales pitch — this is a focused strategy conversation
            </p>
            <p className="text-sm text-foreground/60 text-center leading-relaxed">
              We'll discuss your goals, systems, and the right next step for your business.
              <br />
              Your information stays private and is only used for your request.
            </p>
          </div>

          {/* Alternative Contact */}
          {email && (
            <div className="mb-8 p-4 bg-background/50 rounded-lg border border-border/30">
              <p className="text-sm text-foreground/70">
                We've sent confirmation details to <span className="font-medium text-foreground">{email}</span>
              </p>
            </div>
          )}

          {/* Secondary CTA */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-foreground/60 hover:text-foreground font-medium transition-colors duration-200 text-sm"
          >
            Return to Site <ArrowRight size={16} />
          </Link>
        </div>

        {/* Estimator Teaser - Alternative Path */}
        {!hasScoreData && (
          <div className="mt-12 pt-8 border-t border-border/30">
            <p className="text-sm text-foreground/60 text-center mb-6">
              Want a quick estimate before your call?
            </p>
            <EstimatorTeaser 
              variant="compact"
              headline="Get a Quick Cost Estimate"
              ctaText="Start Estimate"
            />
          </div>
        )}

        {/* Hidden iClosed Calendar - loaded in background */}
        <script async src="https://app.iclosed.io/assets/widget.js" />
      </div>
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

