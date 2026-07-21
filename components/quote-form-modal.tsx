'use client'

import { useEffect, useState } from 'react'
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
      { label: 'Custom Software', icon: '⚙️', value: 'custom-software' },
      { label: 'Web Application', icon: '🌐', value: 'web-app' },
      { label: 'Mobile App', icon: '📱', value: 'mobile-app' },
      { label: 'AI / Automation', icon: '🤖', value: 'ai-automation' },
      { label: 'ERP / Odoo', icon: '🏢', value: 'erp-odoo' },
      { label: 'Integration / API', icon: '🔗', value: 'integration' },
      { label: 'Not sure yet', icon: '💡', value: 'unsure' },
    ],
  },
  {
    id: 2,
    question: "What industry are you in?",
    field: 'industry',
    options: [
      { label: 'Healthcare', icon: '🏥', value: 'healthcare' },
      { label: 'Finance & Banking', icon: '💳', value: 'finance' },
      { label: 'Logistics', icon: '🚚', value: 'logistics' },
      { label: 'E-commerce', icon: '🛍️', value: 'ecommerce' },
      { label: 'Real Estate', icon: '🏠', value: 'real-estate' },
      { label: 'Manufacturing', icon: '🏭', value: 'manufacturing' },
      { label: 'Other', icon: '📋', value: 'other' },
    ],
  },
  {
    id: 3,
    question: "What's your estimated budget?",
    field: 'budget',
    options: [
      { label: 'Under $25K', icon: '💰', value: 'under-25k' },
      { label: '$25K – $75K', icon: '💰', value: '25k-75k' },
      { label: '$75K – $150K', icon: '💰', value: '75k-150k' },
      { label: '$150K – $300K', icon: '💰', value: '150k-300k' },
      { label: '$300K+', icon: '💰', value: '300k-plus' },
      { label: 'Not sure yet', icon: '🤔', value: 'unsure' },
    ],
  },
  {
    id: 4,
    question: "When do you need to get started?",
    field: 'timeline',
    options: [
      { label: 'Immediately', icon: '🚀', value: 'immediately' },
      { label: 'Within 1 month', icon: '📅', value: '1-month' },
      { label: '1–3 months', icon: '📅', value: '1-3-months' },
      { label: '3–6 months', icon: '📅', value: '3-6-months' },
      { label: 'Just exploring', icon: '🔍', value: 'exploring' },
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
    void prepareCtmAttribution({ timeoutMs: 4000, settleMs: 300 })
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-form-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Progress bar */}
        {!submitted && (
          <div className="h-1 bg-slate-100">
            <div
              className="h-full bg-violet-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        <div className="p-8">
          {submitted ? (
            /* Success state */
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{"You're all set!"}</h2>
              <p className="text-slate-600 max-w-sm">
                {"We've received your details. A member of our team will reach out within 1 business day."}
              </p>
              <button
                onClick={onClose}
                className="mt-4 rounded-full bg-violet-600 px-8 py-3 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
              >
                Close
              </button>
            </div>
          ) : isContactStep ? (
            /* Contact info step */
            <div>
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
                  Last step
                </span>
                <h2 id="quote-form-title" className="mt-1 text-2xl font-bold text-slate-900">
                  Where should we send your quote?
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData(p => ({ ...p, phone: formatUsPhone(e.target.value) }))}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Work email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Anything else we should know?
                  </label>
                  <textarea
                    value={formData.details}
                    onChange={e => setFormData(p => ({ ...p, details: e.target.value }))}
                    rows={3}
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                    placeholder="Tell us about your project, timeline, or any questions..."
                  />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(s => s - 1)}
                    className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center gap-2 rounded-full bg-violet-600 px-8 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60 transition-colors"
                  >
                    {submitting ? 'Sending...' : 'Get My Quote'}
                    {!submitting && <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
                {submitError && (
                  <p className="text-sm text-red-600" role="alert">
                    {submitError}
                  </p>
                )}
              </form>
            </div>
          ) : (
            /* Question steps */
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
                  Step {currentStep + 1} of {totalSteps}
                </span>
              </div>
              <h2 id="quote-form-title" className="mb-6 text-2xl font-bold text-slate-900">
                {steps[currentStep].question}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {steps[currentStep].options.map(opt => {
                  const field = steps[currentStep].field as keyof FormData
                  const isSelected = formData[field] === opt.value
                  return (
                    <button
                      key={opt.value}
                      onClick={() => selectOption(field, opt.value)}
                      className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-all ${
                        isSelected
                          ? 'border-violet-600 bg-violet-50 text-violet-700'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:bg-violet-50/50'
                      }`}
                    >
                      <span className="text-xl leading-none">{opt.icon}</span>
                      <span>{opt.label}</span>
                    </button>
                  )
                })}
              </div>
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(s => s - 1)}
                  className="mt-6 flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
