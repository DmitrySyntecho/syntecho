'use client'

import { useState, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Shield, Lock, Clock } from 'lucide-react'
import { FormStep } from './form-step'
import { FormConfig, FormData } from '@/lib/form-configs/types'

interface MultiStepFormProps {
  config: FormConfig
  onComplete: (data: FormData) => void
  isLoading?: boolean
}

export function MultiStepForm({ config, onComplete, isLoading = false }: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<FormData>({})
  const [submitting, setSubmitting] = useState(false)

  const currentQuestion = config.questions[currentStep]
  const isLastStep = currentStep === config.questions.length - 1
  const progress = ((currentStep + 1) / config.questions.length) * 100
  const hasAnswer = formData[currentQuestion.id]

  const handleAnswer = useCallback(async (answer: string | string[]) => {
    const newData = {
      ...formData,
      [currentQuestion.id]: answer,
    }
    setFormData(newData)
  }, [currentQuestion.id, formData])

  const handleAutoAdvance = useCallback(async () => {
    if (isLastStep) {
      setSubmitting(true)
      try {
        await onComplete({
          ...formData,
          [currentQuestion.id]: formData[currentQuestion.id],
          formType: config.id,
          submittedAt: new Date().toISOString(),
        })
      } finally {
        setSubmitting(false)
      }
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }, [isLastStep, currentStep, currentQuestion, formData, config.id, onComplete])

  const handleManualNext = useCallback(() => {
    if (hasAnswer) {
      handleAutoAdvance()
    }
  }, [hasAnswer, handleAutoAdvance])

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }, [currentStep])

  // Determine if current question is sensitive (email/phone)
  const isSensitiveStep = currentQuestion.type === 'email' || currentQuestion.type === 'phone'

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* Step Progress */}
      <div className="flex flex-col gap-3">
        <div className="flex gap-1.5" aria-hidden="true">
          {config.questions.map((q, i) => (
            <span
              key={q.id}
              className="h-1 flex-1 rounded-full transition-colors duration-500"
              style={{ background: i <= currentStep ? 'var(--rd-accent)' : 'var(--rd-line)' }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[12px]">
          <span style={{ color: 'var(--rd-text-3)' }}>Step {currentStep + 1} of {config.questions.length}</span>
          <span style={{ color: 'var(--rd-accent)' }}>{Math.round(progress)}% complete</span>
        </div>
      </div>
      
      {/* Trust Badge - shows on sensitive fields */}
      {isSensitiveStep && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
          <div className="flex items-center gap-1.5">
            <Shield size={14} style={{ color: 'var(--rd-accent)' }} />
            <span>256-bit SSL Encrypted</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Lock size={14} style={{ color: 'var(--rd-accent)' }} />
            <span>Never shared or sold</span>
          </div>
        </div>
      )}

      {/* Form Container */}
      <div className="mt-8 flex min-h-96 flex-col justify-between">
        {/* Question */}
        <div>
          <h2 className="mb-6 text-[24px] font-medium leading-tight tracking-[-0.02em] md:text-[28px]" style={{ color: 'var(--rd-text)' }}>
            {currentQuestion.question}
          </h2>

          {/* Answer Options */}
          <FormStep
            question={currentQuestion}
            selectedAnswer={formData[currentQuestion.id]}
            onAnswer={handleAnswer}
            isLoading={submitting || isLoading}
            onAutoAdvance={handleAutoAdvance}
          />
        </div>

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-between gap-4 border-t pt-6" style={{ borderColor: 'var(--rd-line)' }}>
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 0 || submitting || isLoading}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors hover:text-[color:var(--rd-text)] disabled:cursor-not-allowed disabled:opacity-40"
            style={{ color: 'var(--rd-text-3)' }}
          >
            <ChevronLeft size={16} />
            Back
          </button>

          <div className="font-mono text-[12px]" style={{ color: 'var(--rd-text-3)' }}>
            {currentStep + 1} of {config.questions.length}
          </div>

          {!isLastStep && (
            <button
              type="button"
              onClick={handleManualNext}
              disabled={!hasAnswer || submitting || isLoading}
              className="rd-btn rd-btn-primary rd-btn-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next <ChevronRight size={16} />
            </button>
          )}

          {isLastStep && (
            <button
              type="button"
              onClick={handleAutoAdvance}
              disabled={!hasAnswer || submitting || isLoading}
              className="rd-btn rd-btn-primary rd-btn-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'Processing...' : 'Schedule Call'} <ChevronRight size={16} />
            </button>
          )}
        </div>
        
        {/* Footer Trust Section */}
        <div className="mt-6 border-t pt-6" style={{ borderColor: 'var(--rd-line)' }}>
          <div className="flex flex-col items-center justify-center gap-3 text-[12px] md:flex-row md:gap-8" style={{ color: 'var(--rd-text-3)' }}>
            <div className="flex items-center gap-1.5">
              <Clock size={12} />
              <span>Takes about 2 minutes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Shield size={12} />
              <span>Your data is secure and never shared</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
