'use client'

import { useState, useCallback } from 'react'
import { ChevronRight, DollarSign, Zap, Clock, BarChart3 } from 'lucide-react'
import { ContactStep } from './contact-step'
import { calculateEstimatorScore, getComplexityLabel, getBudgetEstimate, getTimelineEstimate, getPricingFactorsBreakdown } from '@/lib/estimator-scoring'
import { getCtmEmbedUrl, prepareCtmAttribution, type CtmSubmission } from '@/lib/ctm-client'

type EstimatorMode = 'full' | 'modal' | 'embedded'

interface SoftwareProjectEstimatorProps {
  mode?: EstimatorMode
  className?: string
}

interface EstimatorData {
  projectType?: string
  companySize?: string
  featuresRequired?: string[]
  timeline?: string
  budgetRange?: string
  integrationsNeeded?: string[]
  email?: string
  phone?: string
}

interface EstimatorStep {
  title: string
  description: string
  type: 'choice' | 'checkbox' | 'text'
  options?: string[]
}

const steps: EstimatorStep[] = [
  {
    title: 'What type of project are you building?',
    description: 'Understanding your project scope helps us estimate accurately',
    type: 'choice',
    options: [
      'Custom Web Application',
      'SaaS Platform',
      'Internal Business Tool',
      'Customer Portal',
      'Mobile App',
      'Not sure yet',
    ],
  },
  {
    title: 'How many people are on your team?',
    description: 'Team size affects complexity and coordination needs',
    type: 'choice',
    options: ['1-10', '11-50', '51-200', '200+'],
  },
  {
    title: 'What features do you need?',
    description: 'Select all that apply',
    type: 'checkbox',
    options: [
      'User Authentication',
      'Payment Processing',
      'Real-time Data Sync',
      'Advanced Reporting',
      'Mobile Responsiveness',
      'Multi-tenant System',
      'API Integrations',
      'Custom Workflows',
    ],
  },
  {
    title: 'What is your ideal timeline?',
    description: 'Timeline impacts team allocation and delivery approach',
    type: 'choice',
    options: ['ASAP (1-3 months)', 'Next quarter (3-6 months)', 'Next 6+ months', 'Flexible'],
  },
  {
    title: 'What is your budget range?',
    description: 'This helps us scope the right solution for you',
    type: 'choice',
    options: ['$25K-$50K', '$50K-$100K', '$100K-$250K', '$250K+', 'Not sure yet'],
  },
  {
    title: 'What integrations do you need?',
    description: 'Select all that apply',
    type: 'checkbox',
    options: [
      'CRM (Salesforce, HubSpot)',
      'ERP (Odoo, NetSuite)',
      'Accounting (QuickBooks, Xero)',
      'Payment Gateway (Stripe, PayPal)',
      'Email/Communication',
      'Analytics Tools',
      'Cloud Storage',
      'Custom APIs',
    ],
  },
  {
    title: 'Let us know the best way to reach you',
    description: 'We will only contact you about your project',
    type: 'text',
    options: undefined,
  },
]

export function SoftwareProjectEstimator({ 
  mode = 'full',
  className = '' 
}: SoftwareProjectEstimatorProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<EstimatorData>({})
  const [submitting, setSubmitting] = useState(false)
  const [completed, setCompleted] = useState(false)

  const step = steps[currentStep]
  const currentAnswer = getAnswerForStep(currentStep, formData)
  const isLastStep = currentStep === steps.length - 1

  // Contact step is valid when both email and phone pass validation
  const contactValid =
    isLastStep &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email || '') &&
    (formData.phone || '').replace(/\D/g, '').length >= 10

  const hasAnswer = isLastStep
    ? contactValid
    : currentAnswer !== undefined && currentAnswer !== '' &&
      (Array.isArray(currentAnswer) ? currentAnswer.length > 0 : true)

  function getAnswerForStep(stepIndex: number, data: EstimatorData): any {
    switch (stepIndex) {
      case 0: return data.projectType
      case 1: return data.companySize
      case 2: return data.featuresRequired
      case 3: return data.timeline
      case 4: return data.budgetRange
      case 5: return data.integrationsNeeded
      case 6: return data.email
      default: return undefined
    }
  }

  const handleAnswer = useCallback((answer: string | string[]) => {
    const newData = { ...formData }
    switch (currentStep) {
      case 0: newData.projectType = answer as string; break
      case 1: newData.companySize = answer as string; break
      case 2: newData.featuresRequired = answer as string[]; break
      case 3: newData.timeline = answer as string; break
      case 4: newData.budgetRange = answer as string; break
      case 5: newData.integrationsNeeded = answer as string[]; break
      case 6: newData.email = answer as string; break
    }
    setFormData(newData)
  }, [currentStep, formData])

  const handleContactChange = useCallback((data: { email: string; phone: string }) => {
    setFormData(prev => ({ ...prev, email: data.email, phone: data.phone }))
  }, [])

  const handleNext = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else if (hasAnswer) {
      handleSubmit()
    }
  }, [currentStep, hasAnswer])

  const handleSubmit = async () => {
    setSubmitting(true)
    
    // Calculate complexity score
    const score = calculateEstimatorScore(formData)
    const budgetEstimate = getBudgetEstimate(score.complexity)
    const timelineEstimate = getTimelineEstimate(score.complexity)

    const visitorSid = await prepareCtmAttribution()
    const ctm: CtmSubmission = {
      email: formData.email,
      phone_number: formData.phone,
      message:
        `Cost estimate request — ${getComplexityLabel(score.complexity)} complexity.\n` +
        `Project: ${formData.projectType || '—'}, Company: ${formData.companySize || '—'}, ` +
        `Timeline: ${formData.timeline || '—'}, Budget: ${formData.budgetRange || '—'}\n` +
        `Estimated range: $${budgetEstimate.min.toLocaleString()}–$${budgetEstimate.max.toLocaleString()}`,
      custom: {
        source: 'cost-estimator',
        project_type: formData.projectType,
        company_size: formData.companySize,
        features: (formData.featuresRequired || []).join(', '),
        timeline: formData.timeline,
        budget: formData.budgetRange,
        integrations: (formData.integrationsNeeded || []).join(', '),
        complexity_score: score.total,
        complexity_level: score.complexity,
        estimated_range: `$${budgetEstimate.min}-$${budgetEstimate.max}`,
      },
      visitor_sid: visitorSid,
      embed_url: getCtmEmbedUrl(),
    }

    try {
      // Submit to API with score data
      const response = await fetch('/api/estimator/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          complexityScore: score.total,
          complexityLevel: score.complexity,
          budgetMin: budgetEstimate.min,
          budgetMax: budgetEstimate.max,
          timelineWeeks: timelineEstimate.max,
          ctm,
        }),
      })

      if (response.ok) {
        setCompleted(true)
        // Redirect to estimator results page
        const params = new URLSearchParams({
          email: formData.email || '',
          phone: formData.phone || '',
          score: String(score.total),
          complexity: score.complexity,
          rangeMin: String(budgetEstimate.min),
          rangeMax: String(budgetEstimate.max),
          timeline: String(timelineEstimate.max),
        })
        setTimeout(() => {
          window.location.href = `/estimator/results?${params.toString()}`
        }, 2000)
      }
    } catch (error) {
      console.error('[v0] Estimator submission error:', error)
      const score = calculateEstimatorScore(formData)
      const budgetEstimate = getBudgetEstimate(score.complexity)
      const timelineEstimate = getTimelineEstimate(score.complexity)
      setCompleted(true)
      const params = new URLSearchParams({
        email: formData.email || '',
        score: String(score.total),
        complexity: score.complexity,
        rangeMin: String(budgetEstimate.min),
        rangeMax: String(budgetEstimate.max),
        timeline: String(timelineEstimate.max),
      })
      setTimeout(() => {
        window.location.href = `/estimator/results?${params.toString()}`
      }, 2000)
    }
  }

  if (completed) {
    return (
      <div className={`w-full ${mode === 'modal' ? 'px-4 py-8' : 'max-w-2xl mx-auto px-4 py-16'} flex flex-col items-center justify-center gap-4 text-center ${className}`}>
        <span className="rd-icon h-16 w-16">
          <Zap size={28} style={{ color: 'var(--rd-signal)' }} />
        </span>
        <h2 className="text-[26px] font-medium tracking-[-0.02em]" style={{ color: 'var(--rd-text)' }}>Thank you!</h2>
        <p className="text-[16px]" style={{ color: 'var(--rd-text-2)' }}>Redirecting you to schedule your consultation...</p>
      </div>
    )
  }

  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className={`w-full ${mode === 'modal' ? 'px-4 py-6' : 'max-w-2xl mx-auto px-4 py-8'} ${className}`}>
      {/* Header */}
      <div className="mb-10 flex flex-col gap-3">
        <h2 className="rd-h2 text-[30px] md:text-[36px]" style={{ color: 'var(--rd-text)' }}>
          Software Project Cost Estimator
        </h2>
        <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
          Get an instant project estimate in under 2 minutes
        </p>
      </div>

      {/* Progress */}
      <div className="mb-10 flex flex-col gap-3">
        <div className="flex gap-1.5" aria-hidden="true">
          {steps.map((_, i) => (
            <span
              key={i}
              className="h-1 flex-1 rounded-full transition-colors duration-500"
              style={{ background: i <= currentStep ? 'var(--rd-accent)' : 'var(--rd-line)' }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            Step {currentStep + 1} of {steps.length}
          </span>
          <span className="font-mono text-[13px]" style={{ color: 'var(--rd-text-3)' }}>{Math.round(progress)}% complete</span>
        </div>
      </div>

      {/* Step Content */}
      <div className="mb-8 rounded-[20px] bg-white p-6 md:p-8" style={{ boxShadow: '0 0 0 1px var(--rd-line) inset' }}>
        {/* Step Title and Description */}
        <div className="mb-6 flex flex-col gap-2">
          <h2 className="text-[24px] font-medium leading-tight tracking-[-0.02em] md:text-[26px]" style={{ color: 'var(--rd-text)' }}>
            {step.title}
          </h2>
          <p className="text-[15px]" style={{ color: 'var(--rd-text-2)' }}>{step.description}</p>
        </div>

        {/* Step Options */}
        {step.type === 'choice' && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {step.options?.map(option => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  handleAnswer(option)
                  setTimeout(handleNext, 300)
                }}
                className="rd-option justify-between"
                data-selected={currentAnswer === option || undefined}
              >
                {option}
                <span
                  className="h-4 w-4 flex-none rounded-full transition-all"
                  style={currentAnswer === option
                    ? { background: 'var(--rd-accent)', boxShadow: '0 0 0 3px #fff inset, 0 0 0 1.5px var(--rd-accent)' }
                    : { boxShadow: '0 0 0 1.5px var(--rd-line) inset' }}
                />
              </button>
            ))}
          </div>
        )}

        {step.type === 'checkbox' && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {step.options?.map(option => {
              const selected = Array.isArray(currentAnswer) ? currentAnswer : []
              const on = selected.includes(option)
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    const newSelected = selected.includes(option)
                      ? selected.filter(s => s !== option)
                      : [...selected, option]
                    handleAnswer(newSelected)
                  }}
                  className="rd-option"
                  data-selected={on || undefined}
                >
                  <span
                    className="grid h-5 w-5 flex-none place-items-center rounded-[6px] transition-all"
                    style={on ? { background: 'var(--rd-accent)' } : { boxShadow: '0 0 0 1.5px var(--rd-line) inset' }}
                  >
                    {on && (
                      <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </span>
                  {option}
                </button>
              )
            })}
          </div>
        )}

        {step.type === 'text' && (
          <ContactStep
            value={{ email: formData.email || '', phone: formData.phone || '' }}
            onChange={handleContactChange}
            onSubmit={handleNext}
            submitting={submitting}
          />
        )}
      </div>

      {/* Results Preview - Show on final step */}
      {isLastStep && currentAnswer && (
        <div className="rd rd-dark mt-10 rounded-[20px] p-6 md:p-8">
          {(() => {
            const score = calculateEstimatorScore(formData)
            const budgetEstimate = getBudgetEstimate(score.complexity)
            const timelineEstimate = getTimelineEstimate(score.complexity)
            
            return (
              <div className="space-y-6">
                <div className="flex flex-col items-center gap-2 border-b pb-6 text-center" style={{ borderColor: 'var(--rd-line-dark)' }}>
                  <h3 className="rd-kicker">
                    <span className="rd-shard" aria-hidden="true" />
                    Your Project Estimate
                  </h3>
                  <p className="text-[16px]" style={{ color: 'var(--rd-on-dark-2)' }}>Based on your responses</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {/* Complexity */}
                  <div className="text-center">
                    <div className="mb-2 flex items-center justify-center gap-2">
                      <BarChart3 size={16} style={{ color: 'var(--rd-accent-soft)' }} />
                      <span className="font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>Complexity</span>
                    </div>
                    <div className="text-[24px] font-medium tracking-[-0.02em] text-white">{getComplexityLabel(score.complexity)}</div>
                  </div>
                  
                  {/* Budget */}
                  <div className="text-center">
                    <div className="mb-2 flex items-center justify-center gap-2">
                      <DollarSign size={16} style={{ color: 'var(--rd-accent-soft)' }} />
                      <span className="font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>Investment</span>
                    </div>
                    <div className="text-[24px] font-medium tracking-[-0.02em] text-white">{budgetEstimate.label}</div>
                  </div>
                  
                  {/* Timeline */}
                  <div className="text-center">
                    <div className="mb-2 flex items-center justify-center gap-2">
                      <Clock size={16} style={{ color: 'var(--rd-accent-soft)' }} />
                      <span className="font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>Timeline</span>
                    </div>
                    <div className="text-[24px] font-medium tracking-[-0.02em] text-white">{timelineEstimate.label}</div>
                  </div>
                </div>
                
                <div className="pt-2 text-center text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  This estimate is based on common project ranges for software systems with similar complexity.
                </div>
                
                {/* Pricing Factors Breakdown */}
                <div className="border-t pt-6" style={{ borderColor: 'var(--rd-line-dark)' }}>
                  <h4 className="mb-4 font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-2)' }}>What affects pricing</h4>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {getPricingFactorsBreakdown().map((factor, idx) => (
                      <div key={idx} className="rd-card rd-card-dark rounded-[12px] p-3">
                        <div className="mb-1 text-[14px] font-medium text-white">{factor.factor}</div>
                        <div className="text-[12px]" style={{ color: 'var(--rd-on-dark-2)' }}>{factor.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })()}
        </div>
      )}

      {/* Footer with CTA */}
      <div className="mt-8 flex items-center justify-between">
        {currentStep > 0 && (
          <button
            type="button"
            onClick={() => setCurrentStep(currentStep - 1)}
            className="text-[14px] font-medium transition-colors hover:text-[color:var(--rd-text)]"
            style={{ color: 'var(--rd-text-3)' }}
          >
            Back
          </button>
        )}
        <div className="flex-1" />
        <button
          type="button"
          onClick={handleNext}
          disabled={!hasAnswer || submitting}
          className="rd-btn rd-btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLastStep ? (submitting ? 'Processing...' : 'Get Estimate') : 'Next'} <ChevronRight size={18} />
        </button>
      </div>

      {/* Trust Footer */}
      <div className="mt-8 flex justify-center gap-4 border-t pt-6 text-[12px]" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-3)' }}>
        <span>Takes ~2 min</span>
        <span>•</span>
        <span>Your data is secure</span>
      </div>
    </div>
  )
}
