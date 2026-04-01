'use client'

import { useState, useCallback } from 'react'
import { ChevronRight, Shield, Lock, Clock } from 'lucide-react'
import { FormStep } from './form-step'
import { StepProgress } from './step-progress'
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
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      {/* Step Progress */}
      <StepProgress current={currentStep + 1} total={config.questions.length} />
      
      {/* Trust Badge - shows on sensitive fields */}
      {isSensitiveStep && (
        <div className="mt-6 flex items-center justify-center gap-6 text-xs text-foreground/50">
          <div className="flex items-center gap-1.5">
            <Shield size={14} className="text-primary/60" />
            <span>256-bit SSL Encrypted</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Lock size={14} className="text-primary/60" />
            <span>Never shared or sold</span>
          </div>
        </div>
      )}

      {/* Form Container */}
      <div className="mt-8 min-h-96 flex flex-col justify-between">
        {/* Question */}
        <div>
          <h2 className="text-3xl font-semibold text-foreground mb-8 text-balance leading-tight">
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
        <div className="flex items-center justify-between mt-12 pt-6 border-t border-border/30">
          <button
            onClick={handleBack}
            disabled={currentStep === 0 || submitting || isLoading}
            className="px-4 py-2 text-sm font-medium text-foreground/60 hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>

          <div className="text-xs text-foreground/50 font-medium">
            {currentStep + 1} of {config.questions.length}
          </div>

          {!isLastStep && (
            <button
              onClick={handleManualNext}
              disabled={!hasAnswer || submitting || isLoading}
              className="flex items-center gap-2 px-6 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 active:scale-95"
            >
              Next <ChevronRight size={16} />
            </button>
          )}

          {isLastStep && (
            <button
              onClick={handleAutoAdvance}
              disabled={!hasAnswer || submitting || isLoading}
              className="flex items-center gap-2 px-6 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 active:scale-95"
            >
              {submitting ? 'Processing...' : 'Schedule Call'} <ChevronRight size={16} />
            </button>
          )}
        </div>
        
        {/* Footer Trust Section */}
        <div className="mt-8 pt-6 border-t border-border/20">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-xs text-foreground/40">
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
