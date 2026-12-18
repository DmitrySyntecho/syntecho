'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { getCtmEmbedUrl, prepareCtmAttribution, rescanCtm } from '@/lib/ctm-client'
import { formatUsPhone } from '@/lib/format'

interface QuoteFormModalProps {
  isOpen: boolean
  onClose: () => void
}

const steps = [
  {
    id: 1,
    question: "What best describes your project?",
    field: 'projectType',
    options: [
      { label: 'Custom Software', icon: 'custom', value: 'custom-software' },
      { label: 'Web Application', icon: 'web', value: 'web-app' },
      { label: 'Mobile App', icon: 'mobile', value: 'mobile-app' },
      { label: 'AI / Automation', icon: 'ai', value: 'ai-automation' },
      { label: 'ERP / Odoo', icon: 'erp', value: 'erp-odoo' },
      { label: 'Integration / API', icon: 'workflows', value: 'integration' },
      { label: 'Not sure yet', icon: 'discovery', value: 'unsure' },
    ],
  },
  {
    id: 2,
    question: "What industry are you in?",
    field: 'industry',
    options: [
      { label: 'Healthcare', icon: 'healthcare', value: 'healthcare' },
      { label: 'Finance & Banking', icon: 'finance', value: 'finance' },
      { label: 'Logistics', icon: 'logistics', value: 'logistics' },
      { label: 'E-commerce', icon: 'ecommerce', value: 'ecommerce' },
      { label: 'Real Estate', icon: 'realestate', value: 'real-estate' },
      { label: 'Manufacturing', icon: 'enterprise', value: 'manufacturing' },
      { label: 'Other', icon: 'professional', value: 'other' },
    ],
  },
  {
    id: 3,
    question: "What's your estimated budget?",
    field: 'budget',
    options: [
      { label: 'Under $25K', icon: '', value: 'under-25k' },
      { label: '$25K – $75K', icon: '', value: '25k-75k' },
      { label: '$75K – $150K', icon: '', value: '75k-150k' },
      { label: '$150K – $300K', icon: '', value: '150k-300k' },
      { label: '$300K+', icon: '', value: '300k-plus' },
      { label: 'Not sure yet', icon: 'consulting', value: 'unsure' },
    ],
  },
  {
    id: 4,
    question: "When do you need to get started?",
    field: 'timeline',
    options: [
      { label: 'Immediately', icon: '', value: 'immediately' },
      { label: 'Within 1 month', icon: '', value: '1-month' },
      { label: '1–3 months', icon: '', value: '1-3-months' },
      { label: '3–6 months', icon: '', value: '3-6-months' },
      { label: 'Just exploring', icon: '', value: 'exploring' },
    ],
  },
]

type FormData = {
  projectType: string
  industry: string
  budget: string
  timeline: string
  name: string
  email: string
  phone: string
  details: string
}

export function QuoteFormModal({ isOpen, onClose }: QuoteFormModalProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [formData, setFormData] = useState<FormData>({
    projectType: '',
    industry: '',
    budget: '',
    timeline: '',
    name: '',
    email: '',
    phone: '',
    details: '',
  })

  // Warm CTM session as soon as the modal opens (pageview before final submit).
  useEffect(() => {
    if (!isOpen) return
    rescanCtm()
    void prepareCtmAttribution({ timeoutMs: 5000, settleMs: 400 })
  }, [isOpen])

  if (!isOpen) return null

  const totalSteps = steps.length + 1 // +1 for contact info step
  const isContactStep = currentStep === steps.length
  const progress = ((currentStep) / totalSteps) * 100

  function selectOption(field: string, value: string) {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Auto-advance after short delay
    setTimeout(() => {
      setCurrentStep(s => s + 1)
    }, 200)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')
    const summary = `Project Type: ${formData.projectType}\nIndustry: ${formData.industry}\nBudget: ${formData.budget}\nTimeline: ${formData.timeline}\n\nDetails: ${formData.details}`
    try {
      const visitorSid = await prepareCtmAttribution()
      const ctm = {
        caller_name: formData.name,
        phone_number: formData.phone,
        email: formData.email,
        message: summary,
        custom: {
          project_type: formData.projectType,
          industry: formData.industry,
          budget: formData.budget,
          timeline: formData.timeline,
          source: 'quote-form',
        },
        visitor_sid: visitorSid,
        embed_url: getCtmEmbedUrl(),
      }
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: summary,
          source: 'quote-form',
          ctm,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setSubmitError(data.error || 'Something went wrong. Please try again.')
        return
      }
      setSubmitted(true)
    } catch {
      setSubmitError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const stepNo = Math.min(currentStep + 1, totalSteps)

  return createPortal(
    <div className="rd fixed inset-0 z-[150] flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="quote-form-title">
      <div className="rd-modal-backdrop absolute inset-0" onClick={onClose} />

      <div className="rd-modal-panel relative flex max-h-[92vh] w-full max-w-[600px] flex-col overflow-hidden rounded-t-[24px] bg-white sm:rounded-[24px]">
        <div className="flex items-center justify-between gap-4 px-6 pt-6 md:px-8 md:pt-7">
          {!submitted ? (
            <div className="flex flex-1 gap-1.5" aria-hidden="true">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <span
                  key={i}
                  className="h-1 flex-1 rounded-full transition-colors duration-500"
                  style={{ background: i <= currentStep ? 'var(--rd-accent)' : 'var(--rd-line)' }}
                />
              ))}
            </div>
          ) : (
            <span />
          )}
          <button
            onClick={onClose}
            className="grid h-10 w-10 flex-none place-items-center rounded-full transition-colors hover:bg-[color:var(--rd-line)]"
            style={{ background: 'var(--rd-paper)', color: 'var(--rd-text)' }}
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 pb-7 pt-5 md:px-8 md:pb-8">
          {submitted ? (
            <div className="flex flex-col items-center gap-5 py-8 text-center">
              <span className="rd-icon h-16 w-16">
                <CheckCircle2 className="h-7 w-7" style={{ color: 'var(--rd-signal)' }} />
              </span>
              <h2 className="text-[26px] font-medium tracking-[-0.02em]" style={{ color: 'var(--rd-text)' }}>
                {"You're all set!"}
              </h2>
              <p className="max-w-sm text-[16px] leading-relaxed" style={{ color: 'var(--rd-text-2)' }}>
                {"We've received your request and will be in touch within 24 hours with a custom roadmap for your project."}
              </p>
              <button onClick={onClose} className="rd-btn rd-btn-ink mt-2">
                Close
              </button>
            </div>
          ) : isContactStep ? (
            <>
              <div className="mb-6 flex flex-col gap-2">
                <span className="rd-kicker">
                  <span className="rd-shard" aria-hidden="true" />
                  Step {stepNo} of {totalSteps}
                </span>
                <h2 id="quote-form-title" className="text-[26px] font-medium leading-tight tracking-[-0.02em]" style={{ color: 'var(--rd-text)' }}>
                  Where should we send your roadmap?
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="rd-field">
                    <span>
                      Name <em>*</em>
                    </span>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Jane Smith"
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    />
                  </label>
                  <label className="rd-field">
                    <span>
                      Phone <em>*</em>
                    </span>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      placeholder="(561) 555-0142"
                      value={formData.phone}
                      onChange={e => setFormData(p => ({ ...p, phone: formatUsPhone(e.target.value) }))}
                    />
                  </label>
                </div>
                <label className="rd-field">
                  <span>
                    Work email <em>*</em>
                  </span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                  />
                </label>
                <label className="rd-field">
                  <span>Anything else we should know?</span>
                  <textarea
                    rows={3}
                    placeholder="Current tools, deadlines, what is not working…"
                    value={formData.details}
                    onChange={e => setFormData(p => ({ ...p, details: e.target.value }))}
                  />
                </label>
                {submitError && (
                  <p className="rounded-[12px] px-4 py-3 text-[14px]" style={{ background: '#fdecec', color: '#b42318' }} role="alert">
                    {submitError}
                  </p>
                )}
                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(s => s - 1)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors hover:text-[color:var(--rd-text)]"
                    style={{ color: 'var(--rd-text-3)' }}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button type="submit" disabled={submitting} className="rd-btn rd-btn-primary disabled:opacity-60">
                    {submitting ? 'Sending…' : 'Get my roadmap'}
                    {!submitting && <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <div className="mb-6 flex flex-col gap-2">
                <span className="rd-kicker">
                  <span className="rd-shard" aria-hidden="true" />
                  Step {stepNo} of {totalSteps}
                </span>
                <h2 id="quote-form-title" className="text-[26px] font-medium leading-tight tracking-[-0.02em]" style={{ color: 'var(--rd-text)' }}>
                  {steps[currentStep].question}
                </h2>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {steps[currentStep].options.map(opt => {
                  const selected = formData[steps[currentStep].field as keyof FormData] === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => selectOption(steps[currentStep].field, opt.value)}
                      className="rd-option"
                      data-selected={selected || undefined}
                    >
                      {opt.icon ? (
                        <span className="rd-icon h-10 w-10 flex-none rounded-[10px]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/icons/home/${opt.icon}.svg`} alt="" width={28} height={28} />
                        </span>
                      ) : null}
                      {opt.label}
                    </button>
                  )
                })}
              </div>
              {currentStep > 0 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(s => s - 1)}
                  className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors hover:text-[color:var(--rd-text)]"
                  style={{ color: 'var(--rd-text-3)' }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
