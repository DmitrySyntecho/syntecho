'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, ArrowLeft, Send, Building2, Users, Briefcase, Wrench, User } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { cn } from '@/lib/utils'

/* ─── Step data ─── */

const INDUSTRIES = [
  'Professional Services',
  'Marketing / Agency',
  'Healthcare (non-clinical)',
  'Finance / Lending',
  'Construction / Trades',
  'Events / Operations',
  'Other',
]

const COMPANY_SIZES = ['1\u20135', '6\u201320', '21\u201350', '51\u2013200', '200+']

const BUILD_OPTIONS = [
  'Custom software',
  'ERP / CRM',
  'AI automation',
  'Workflow automation',
  'Integrations',
  'Client / Vendor portal',
  'Dashboards & reporting',
  'Not sure yet',
]

/* ─── Types ─── */

type FormData = {
  industry: string
  companySize: string
  companyName: string
  websiteUrl: string
  buildGoals: string[]
  fullName: string
  email: string
  phone: string
}

const initialData: FormData = {
  industry: '',
  companySize: '',
  companyName: '',
  websiteUrl: '',
  buildGoals: [],
  fullName: '',
  email: '',
  phone: '',
}

/* ─── Step config ─── */

const STEPS = [
  { label: 'Industry', icon: Building2 },
  { label: 'Company Size', icon: Users },
  { label: 'Business Info', icon: Briefcase },
  { label: 'What to Build', icon: Wrench },
  { label: 'Contact', icon: User },
]

/* ─── Component ─── */

export default function AssessmentPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<FormData>(initialData)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const [isAnimating, setIsAnimating] = useState(false)

  const totalSteps = STEPS.length

  const toggleBuildGoal = (goal: string) => {
    setData((prev) => ({
      ...prev,
      buildGoals: prev.buildGoals.includes(goal)
        ? prev.buildGoals.filter((g) => g !== goal)
        : [...prev.buildGoals, goal],
    }))
  }

  const canProceed = useCallback(() => {
    switch (step) {
      case 0: return data.industry !== ''
      case 1: return data.companySize !== ''
      case 2: return data.companyName.trim() !== ''
      case 3: return data.buildGoals.length > 0
      case 4: return data.fullName.trim() !== '' && data.email.trim() !== ''
      default: return false
    }
  }, [step, data])

  const goTo = (nextStep: number) => {
    if (isAnimating) return
    setDirection(nextStep > step ? 'forward' : 'back')
    setIsAnimating(true)
    setTimeout(() => {
      setStep(nextStep)
      setIsAnimating(false)
    }, 200)
  }

  const handleSubmit = () => {
    // In production, post data to API here
    router.push('/assessment/thank-you')
  }

  return (
    <>
      {/* Hero - compact to fit above fold */}
      <section className="relative overflow-hidden pt-24 pb-4 lg:pt-28 lg:pb-6">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 60% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>
        <div className="relative mx-auto max-w-2xl px-6 text-center">
          <FadeIn>
            <h1 className="text-2xl font-bold leading-[1.15] tracking-tight text-foreground md:text-3xl lg:text-4xl text-balance">
              Free Systems Assessment
            </h1>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-foreground/60">
              Answer a few quick questions and we&apos;ll send you a clear analysis with recommendations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Progress + Form */}
      <section className="relative pb-20">
        <div className="mx-auto max-w-xl px-6">
          {/* Step indicators */}
          <div className="mb-5">
            <div className="flex items-center justify-between">
              {STEPS.map((s, i) => {
                const Icon = s.icon
                const isActive = i === step
                const isDone = i < step
                return (
                  <div key={s.label} className="flex flex-1 flex-col items-center">
                    <button
                      type="button"
                      onClick={() => i < step && goTo(i)}
                      disabled={i > step}
                      className={cn(
                        'relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300',
                        isActive && 'border-primary bg-primary/15 text-primary scale-110',
                        isDone && 'border-primary bg-primary text-primary-foreground cursor-pointer',
                        !isActive && !isDone && 'border-border/50 bg-secondary text-foreground/30'
                      )}
                      aria-label={`Step ${i + 1}: ${s.label}`}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                    <span className={cn(
                      'mt-2 hidden text-[11px] font-medium sm:block',
                      isActive ? 'text-primary' : isDone ? 'text-foreground/60' : 'text-foreground/30'
                    )}>
                      {s.label}
                    </span>
                    {/* Connector line */}
                    {i < totalSteps - 1 && (
                      <div
                        className={cn(
                          'absolute top-5 h-0.5 transition-all duration-500',
                          isDone ? 'bg-primary' : 'bg-border/40'
                        )}
                        style={{
                          left: `${(100 / totalSteps) * (i + 0.5)}%`,
                          width: `${100 / totalSteps - 6}%`,
                        }}
                      />
                    )}
                  </div>
                )
              })}
            </div>
            {/* Progress bar */}
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-foreground/40">
              <span>Step {step + 1} of {totalSteps}</span>
              <span>{Math.round(((step + 1) / totalSteps) * 100)}%</span>
            </div>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-border/50 bg-card p-6 sm:p-8">
            <div
              className={cn(
                'transition-all duration-200',
                isAnimating && direction === 'forward' && 'translate-x-4 opacity-0',
                isAnimating && direction === 'back' && '-translate-x-4 opacity-0',
                !isAnimating && 'translate-x-0 opacity-100'
              )}
            >
              {/* ── Step 0: Industry ── */}
              {step === 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">What industry are you in?</h2>
                  <p className="mt-1 text-sm text-foreground/50">Select the option that best describes your business.</p>
                  <div className="mt-6 grid gap-2.5">
                    {INDUSTRIES.map((ind) => (
                      <button
                        key={ind}
                        type="button"
                        onClick={() => {
                          setData({ ...data, industry: ind })
                          // Auto-advance after a brief delay
                          setTimeout(() => goTo(1), 350)
                        }}
                        className={cn(
                          'flex items-center gap-3 rounded-xl border px-5 py-3.5 text-left text-sm font-medium transition-all',
                          data.industry === ind
                            ? 'border-primary bg-primary/15 text-primary ring-1 ring-primary/30'
                            : 'border-border bg-secondary text-secondary-foreground hover:border-primary/40 hover:bg-primary/5'
                        )}
                      >
                        <div className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all',
                          data.industry === ind ? 'border-primary bg-primary' : 'border-foreground/20'
                        )}>
                          {data.industry === ind && (
                            <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                          )}
                        </div>
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Step 1: Company Size ── */}
              {step === 1 && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">How many people work at your company?</h2>
                  <p className="mt-1 text-sm text-foreground/50">Approximate headcount is fine.</p>
                  <div className="mt-6 grid gap-2.5">
                    {COMPANY_SIZES.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setData({ ...data, companySize: size })
                          setTimeout(() => goTo(2), 350)
                        }}
                        className={cn(
                          'flex items-center gap-3 rounded-xl border px-5 py-3.5 text-left text-sm font-medium transition-all',
                          data.companySize === size
                            ? 'border-primary bg-primary/15 text-primary ring-1 ring-primary/30'
                            : 'border-border bg-secondary text-secondary-foreground hover:border-primary/40 hover:bg-primary/5'
                        )}
                      >
                        <div className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all',
                          data.companySize === size ? 'border-primary bg-primary' : 'border-foreground/20'
                        )}>
                          {data.companySize === size && (
                            <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                          )}
                        </div>
                        {size} employees
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Step 2: Business Info ── */}
              {step === 2 && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Tell us about your company</h2>
                  <p className="mt-1 text-sm text-foreground/50">We use this to tailor our recommendations.</p>
                  <div className="mt-6 space-y-5">
                    <div>
                      <label htmlFor="co-name" className="mb-2 block text-sm font-medium text-foreground">
                        Company Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="co-name"
                        type="text"
                        value={data.companyName}
                        onChange={(e) => setData({ ...data, companyName: e.target.value })}
                        placeholder="Acme Inc."
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        autoFocus
                      />
                    </div>
                    <div>
                      <label htmlFor="co-url" className="mb-2 block text-sm font-medium text-foreground">
                        Website URL <span className="text-foreground/30">(optional)</span>
                      </label>
                      <input
                        id="co-url"
                        type="url"
                        value={data.websiteUrl}
                        onChange={(e) => setData({ ...data, websiteUrl: e.target.value })}
                        placeholder="https://example.com"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ── Step 3: What do you want to build? ── */}
              {step === 3 && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">What do you want to build?</h2>
                  <p className="mt-1 text-sm text-foreground/50">Select all that apply.</p>
                  <div className="mt-6 grid gap-2.5">
                    {BUILD_OPTIONS.map((option) => {
                      const selected = data.buildGoals.includes(option)
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleBuildGoal(option)}
                          className={cn(
                            'flex items-center gap-3 rounded-xl border px-5 py-3.5 text-left text-sm font-medium transition-all',
                            selected
                              ? 'border-primary bg-primary/15 text-primary ring-1 ring-primary/30'
                              : 'border-border bg-secondary text-secondary-foreground hover:border-primary/40 hover:bg-primary/5'
                          )}
                        >
                          <div className={cn(
                            'flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all',
                            selected ? 'border-primary bg-primary' : 'border-foreground/20'
                          )}>
                            {selected && (
                              <svg className="h-3 w-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          {option}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* ── Step 4: Contact Info ── */}
              {step === 4 && (
                <div>
                  <h2 className="text-xl font-semibold text-foreground">How should we reach you?</h2>
                  <p className="mt-1 text-sm text-foreground/50">We&apos;ll send your assessment to this email.</p>
                  <div className="mt-6 space-y-5">
                    <div>
                      <label htmlFor="full-name" className="mb-2 block text-sm font-medium text-foreground">
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        value={data.fullName}
                        onChange={(e) => setData({ ...data, fullName: e.target.value })}
                        placeholder="Jane Smith"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        autoFocus
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                        Email <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                        Phone <span className="text-foreground/30">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={data.phone}
                        onChange={(e) => setData({ ...data, phone: e.target.value })}
                        placeholder="(555) 123-4567"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-border/30 pt-6">
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={step === 0}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-medium transition-all',
                  step === 0
                    ? 'cursor-not-allowed text-foreground/20'
                    : 'text-foreground/60 hover:text-foreground'
                )}
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>

              {step < totalSteps - 1 ? (
                <button
                  type="button"
                  onClick={() => goTo(step + 1)}
                  disabled={!canProceed()}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all',
                    canProceed()
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90'
                      : 'cursor-not-allowed bg-primary/30 text-primary-foreground/50'
                  )}
                >
                  Continue <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all',
                    canProceed()
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90'
                      : 'cursor-not-allowed bg-primary/30 text-primary-foreground/50'
                  )}
                >
                  Submit <Send className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Trust note */}
          <p className="mt-6 text-center text-xs text-foreground/30">
            No spam. No obligation. We&apos;ll review your info and respond within one business day.
          </p>
        </div>
      </section>
    </>
  )
}
