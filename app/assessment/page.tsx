'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowLeft, Check, ClipboardCheck, Send } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { cn } from '@/lib/utils'

const industries = [
  'Professional Services',
  'Marketing Agency',
  'Healthcare',
  'Finance & Lending',
  'Construction & Trades',
  'Events & Operations',
  'Other',
]

const companySizes = ['1-10', '11-50', '51-200', '200+']

const currentSystems = [
  'Odoo', 'Salesforce', 'HubSpot', 'GoHighLevel', 'QuickBooks',
  'Stripe', 'Shopify', 'WordPress', 'Custom Software', 'Spreadsheets',
  'No System / Manual', 'Other',
]

const painPoints = [
  'Disconnected systems & data silos',
  'Too much manual data entry',
  'No real-time reporting or dashboards',
  'Slow or broken client-facing portals',
  'Invoice & billing bottlenecks',
  'No automation for repetitive tasks',
  'Outdated or legacy software',
  'Compliance & security concerns',
  'Scaling issues with current tools',
  'AI & automation opportunities unexplored',
]

const budgetRanges = [
  'Under $25k',
  '$25k - $50k',
  '$50k - $100k',
  '$100k - $250k',
  '$250k+',
  'Not sure yet',
]

const timelines = [
  'Immediately',
  'Within 1-3 months',
  '3-6 months',
  '6+ months',
  'Just exploring',
]

type StepData = {
  industry: string
  companySize: string
  systems: string[]
  painPoints: string[]
  budget: string
  timeline: string
  name: string
  email: string
  company: string
  description: string
}

const initialData: StepData = {
  industry: '',
  companySize: '',
  systems: [],
  painPoints: [],
  budget: '',
  timeline: '',
  name: '',
  email: '',
  company: '',
  description: '',
}

export default function AssessmentPage() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<StepData>(initialData)
  const [submitted, setSubmitted] = useState(false)

  const totalSteps = 5

  const toggleArrayItem = (key: 'systems' | 'painPoints', item: string) => {
    setData((prev) => ({
      ...prev,
      [key]: prev[key].includes(item) ? prev[key].filter((i) => i !== item) : [...prev[key], item],
    }))
  }

  const canProceed = () => {
    switch (step) {
      case 0: return data.industry && data.companySize
      case 1: return data.systems.length > 0
      case 2: return data.painPoints.length > 0
      case 3: return data.budget && data.timeline
      case 4: return data.name && data.email
      default: return false
    }
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-2xl px-6 text-center">
          <FadeIn>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 ring-1 ring-primary/30">
              <Check className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Assessment received
            </h1>
            <p className="mx-auto mt-4 max-w-lg leading-relaxed text-foreground/60">
              Thank you, {data.name}. We&apos;ll review your submission and get back to you within
              24 hours with a preliminary analysis and next steps.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Call Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Back to Home
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-12 lg:pt-44 lg:pb-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
              <ClipboardCheck className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Free Assessment</span>
            </div>
            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              Systems & AI Assessment
            </h1>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground/60">
              Tell us about your business and current systems. We&apos;ll come back with a
              clear analysis and recommendations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Assessment Form */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-2xl px-6">
          <FadeIn>
            {/* Progress */}
            <div className="mb-8">
              <div className="mb-2 flex items-center justify-between text-xs text-foreground/50">
                <span>Step {step + 1} of {totalSteps}</span>
                <span>{Math.round(((step + 1) / totalSteps) * 100)}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-border/50 bg-card p-8">
              {/* Step 0: Industry & Size */}
              {step === 0 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">What industry are you in?</h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {industries.map((ind) => (
                        <button
                          key={ind}
                          type="button"
                          onClick={() => setData({ ...data, industry: ind })}
                          className={cn(
                            'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                            data.industry === ind
                              ? 'border-primary bg-primary/20 text-primary'
                              : 'border-border bg-secondary text-secondary-foreground hover:border-primary/50'
                          )}
                        >
                          {ind}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">Company size</h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {companySizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setData({ ...data, companySize: size })}
                          className={cn(
                            'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                            data.companySize === size
                              ? 'border-primary bg-primary/20 text-primary'
                              : 'border-border bg-secondary text-secondary-foreground hover:border-primary/50'
                          )}
                        >
                          {size} employees
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Current Systems */}
              {step === 1 && (
                <div>
                  <h2 className="text-lg font-semibold text-foreground">What systems do you currently use?</h2>
                  <p className="mt-1 text-sm text-foreground/50">Select all that apply</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {currentSystems.map((system) => (
                      <button
                        key={system}
                        type="button"
                        onClick={() => toggleArrayItem('systems', system)}
                        className={cn(
                          'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                          data.systems.includes(system)
                            ? 'border-primary bg-primary/20 text-primary'
                            : 'border-border bg-secondary text-secondary-foreground hover:border-primary/50'
                        )}
                      >
                        {system}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Pain Points */}
              {step === 2 && (
                <div>
                  <h2 className="text-lg font-semibold text-foreground">What are your biggest pain points?</h2>
                  <p className="mt-1 text-sm text-foreground/50">Select all that apply</p>
                  <div className="mt-4 space-y-2">
                    {painPoints.map((point) => (
                      <button
                        key={point}
                        type="button"
                        onClick={() => toggleArrayItem('painPoints', point)}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-all',
                          data.painPoints.includes(point)
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border bg-secondary text-secondary-foreground hover:border-primary/50'
                        )}
                      >
                        <div className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all',
                          data.painPoints.includes(point)
                            ? 'border-primary bg-primary'
                            : 'border-border'
                        )}>
                          {data.painPoints.includes(point) && <Check className="h-3 w-3 text-primary-foreground" />}
                        </div>
                        {point}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Budget & Timeline */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">What&apos;s your budget range?</h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {budgetRanges.map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setData({ ...data, budget: range })}
                          className={cn(
                            'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                            data.budget === range
                              ? 'border-primary bg-primary/20 text-primary'
                              : 'border-border bg-secondary text-secondary-foreground hover:border-primary/50'
                          )}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">When do you want to start?</h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {timelines.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setData({ ...data, timeline: t })}
                          className={cn(
                            'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                            data.timeline === t
                              ? 'border-primary bg-primary/20 text-primary'
                              : 'border-border bg-secondary text-secondary-foreground hover:border-primary/50'
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contact Info */}
              {step === 4 && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">Your contact information</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="assess-name" className="mb-2 block text-sm font-medium text-foreground">
                        Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="assess-name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData({ ...data, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="assess-email" className="mb-2 block text-sm font-medium text-foreground">
                        Email <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="assess-email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="assess-company" className="mb-2 block text-sm font-medium text-foreground">Company</label>
                    <input
                      id="assess-company"
                      type="text"
                      value={data.company}
                      onChange={(e) => setData({ ...data, company: e.target.value })}
                      placeholder="Acme Inc."
                      className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="assess-desc" className="mb-2 block text-sm font-medium text-foreground">
                      Anything else we should know?
                    </label>
                    <textarea
                      id="assess-desc"
                      rows={4}
                      value={data.description}
                      onChange={(e) => setData({ ...data, description: e.target.value })}
                      placeholder="Tell us more about your situation, goals, or specific challenges..."
                      className="w-full resize-none rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="mt-8 flex items-center justify-between">
                <button
                  onClick={() => setStep(Math.max(0, step - 1))}
                  disabled={step === 0}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-medium transition-all',
                    step === 0
                      ? 'cursor-not-allowed text-foreground/30'
                      : 'text-foreground/60 hover:text-foreground'
                  )}
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                {step < totalSteps - 1 ? (
                  <button
                    onClick={() => setStep(step + 1)}
                    disabled={!canProceed()}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all',
                      canProceed()
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90'
                        : 'cursor-not-allowed bg-primary/30 text-primary-foreground/50'
                    )}
                  >
                    Next <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!canProceed()}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all',
                      canProceed()
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90'
                        : 'cursor-not-allowed bg-primary/30 text-primary-foreground/50'
                    )}
                  >
                    Submit Assessment <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Trust bar */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn>
            <div className="rounded-2xl border border-border/50 bg-card p-8 text-center">
              <h3 className="text-lg font-semibold text-foreground">What happens next?</h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                <div>
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">1</div>
                  <p className="text-sm font-medium text-foreground">We review your assessment</p>
                  <p className="mt-1 text-xs text-foreground/50">Within 24 hours</p>
                </div>
                <div>
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">2</div>
                  <p className="text-sm font-medium text-foreground">We send an initial analysis</p>
                  <p className="mt-1 text-xs text-foreground/50">With recommendations</p>
                </div>
                <div>
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">3</div>
                  <p className="text-sm font-medium text-foreground">We schedule a discovery call</p>
                  <p className="mt-1 text-xs text-foreground/50">To discuss next steps</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
