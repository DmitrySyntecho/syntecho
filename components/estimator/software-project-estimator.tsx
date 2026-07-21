'use client'

import { useState, useCallback } from 'react'
import { ChevronRight, DollarSign, Zap, Clock, BarChart3 } from 'lucide-react'
import { StepProgress } from '@/components/forms/step-progress'
import { ContactStep } from './contact-step'
import { calculateEstimatorScore, getComplexityLabel, getBudgetEstimate, getTimelineEstimate, getPricingFactorsBreakdown } from '@/lib/estimator-scoring'
import { getCtmEmbedUrl, waitForCtmVisitorSid, submitToCtm, type CtmSubmission } from '@/lib/ctm-client'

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

    // SOP §6.1: browser → FormReactor directly for Session Data binding.
    const visitorSid = await waitForCtmVisitorSid()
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
    const ctmOk = await submitToCtm(ctm)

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
          ctmClientSubmitted: ctmOk,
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
      <div className={`w-full ${mode === 'modal' ? 'px-4 py-8' : 'max-w-2xl mx-auto px-4 py-16'} flex flex-col items-center justify-center ${className}`}>
        <div className="rounded-full bg-primary/10 p-4 mb-6">
          <Zap size={32} className="text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Thank you!</h2>
        <p className="text-foreground/70 text-center">Redirecting you to schedule your consultation...</p>
      </div>
    )
  }

  return (
    <div className={`w-full ${mode === 'modal' ? 'px-4 py-6' : 'max-w-2xl mx-auto px-4 py-8'} ${className}`}>
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">
          Software Project Cost Estimator
        </h2>
        <p className="text-lg text-foreground/60">
          Get an instant project estimate in under 2 minutes
        </p>
      </div>

      {/* Progress */}
      <div className="mb-12">
        <StepProgress current={currentStep + 1} total={steps.length} />
      </div>

      {/* Step Content */}
      <div className="bg-gradient-to-br from-background via-background/98 to-background border border-border/30 rounded-2xl p-8 md:p-10 mb-8 backdrop-blur-sm">
        {/* Step Title and Description */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-2 text-balance">
            {step.title}
          </h2>
          <p className="text-foreground/60">{step.description}</p>
        </div>

        {/* Step Options */}
        {step.type === 'choice' && (
          <div className="space-y-3">
            {step.options?.map(option => (
              <button
                key={option}
                onClick={() => {
                  handleAnswer(option)
                  setTimeout(handleNext, 300)
                }}
                className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 ${
                  currentAnswer === option
                    ? 'border-primary bg-primary/10 shadow-md'
                    : 'border-border hover:border-primary/50 hover:bg-background/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground text-lg">{option}</span>
                  <div className={`w-5 h-5 rounded border-2 transition-all ${
                    currentAnswer === option
                      ? 'bg-primary border-primary'
                      : 'border-border'
                  }`} />
                </div>
              </button>
            ))}
          </div>
        )}

        {step.type === 'checkbox' && (
          <div className="space-y-3">
            {step.options?.map(option => {
              const selected = Array.isArray(currentAnswer) ? currentAnswer : []
              return (
                <button
                  key={option}
                  onClick={() => {
                    const newSelected = selected.includes(option)
                      ? selected.filter(s => s !== option)
                      : [...selected, option]
                    handleAnswer(newSelected)
                  }}
                  className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
                    selected.includes(option)
                      ? 'border-primary bg-primary/10 shadow-md'
                      : 'border-border hover:border-primary/50 hover:bg-background/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                      selected.includes(option)
                        ? 'bg-primary border-primary'
                        : 'border-border'
                    }`}>
                      {selected.includes(option) && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className="font-semibold text-foreground text-lg">{option}</span>
                  </div>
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
        <div className="mt-10 bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 border border-primary/20 rounded-xl p-6 md:p-8">
          {(() => {
            const score = calculateEstimatorScore(formData)
            const budgetEstimate = getBudgetEstimate(score.complexity)
            const timelineEstimate = getTimelineEstimate(score.complexity)
            
            return (
              <div className="space-y-6">
                <div className="text-center pb-6 border-b border-primary/20">
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-primary/70 mb-2">Your Project Estimate</h3>
                  <p className="text-lg text-foreground/60">Based on your responses</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Complexity */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <BarChart3 size={16} className="text-primary/70" />
                      <span className="text-xs font-semibold uppercase text-foreground/60">Complexity</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground">{getComplexityLabel(score.complexity)}</div>
                  </div>
                  
                  {/* Budget */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <DollarSign size={16} className="text-primary/70" />
                      <span className="text-xs font-semibold uppercase text-foreground/60">Investment</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground">{budgetEstimate.label}</div>
                  </div>
                  
                  {/* Timeline */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Clock size={16} className="text-primary/70" />
                      <span className="text-xs font-semibold uppercase text-foreground/60">Timeline</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground">{timelineEstimate.label}</div>
                  </div>
                </div>
                
                <div className="text-xs text-foreground/50 text-center pt-2">
                  This estimate is based on common project ranges for software systems with similar complexity.
                </div>
                
                {/* Pricing Factors Breakdown */}
                <div className="pt-6 border-t border-primary/20">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/70 mb-4">What affects pricing</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {getPricingFactorsBreakdown().map((factor, idx) => (
                      <div key={idx} className="bg-background/40 rounded-lg p-3 border border-primary/10">
                        <div className="text-sm font-semibold text-foreground mb-1">{factor.factor}</div>
                        <div className="text-xs text-foreground/60">{factor.description}</div>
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
      <div className="flex items-center justify-between mt-8">
        {currentStep > 0 && (
          <button
            onClick={() => setCurrentStep(currentStep - 1)}
            className="text-foreground/60 hover:text-foreground transition-colors"
          >
            Back
          </button>
        )}
        <div className="flex-1" />
        <button
          onClick={handleNext}
          disabled={!hasAnswer || submitting}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
        >
          {isLastStep ? (submitting ? 'Processing...' : 'Get Estimate') : 'Next'} <ChevronRight size={18} />
        </button>
      </div>

      {/* Trust Footer */}
      <div className="mt-8 pt-6 border-t border-border/20 flex justify-center gap-4 text-xs text-foreground/40">
        <span>Takes ~2 min</span>
        <span>•</span>
        <span>Your data is secure</span>
      </div>
    </div>
  )
}
