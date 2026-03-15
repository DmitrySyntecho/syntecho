'use client'

import { useState, useCallback } from 'react'
import { ChevronRight } from 'lucide-react'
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

  const handleAnswer = useCallback(async (answer: string | string[]) => {
    const newData = {
      ...formData,
      [currentQuestion.id]: answer,
    }
    setFormData(newData)

    // Auto-advance after selection for better UX
    if (isLastStep) {
      setSubmitting(true)
      try {
        await onComplete({
          ...newData,
          formType: config.id,
          submittedAt: new Date().toISOString(),
        })
      } finally {
        setSubmitting(false)
      }
    } else {
      // Small delay for visual feedback
      setTimeout(() => {
        setCurrentStep(prev => prev + 1)
      }, 300)
    }
  }, [currentStep, currentQuestion, formData, isLastStep, config.id, onComplete])

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }, [currentStep])

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      {/* Step Progress */}
      <StepProgress current={currentStep + 1} total={config.questions.length} />

      {/* Form Container */}
      <div className="mt-8 min-h-96 flex flex-col justify-between">
        {/* Question */}
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-8 text-balance">
            {currentQuestion.question}
          </h2>

          {/* Answer Options */}
          <FormStep
            question={currentQuestion}
            selectedAnswer={formData[currentQuestion.id]}
            onAnswer={handleAnswer}
            isLoading={submitting || isLoading}
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-12 pt-6 border-t border-border">
          <button
            onClick={handleBack}
            disabled={currentStep === 0 || submitting || isLoading}
            className="px-4 py-2 text-sm font-medium text-foreground/60 hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>

          <div className="text-xs text-foreground/50">
            {currentStep + 1} of {config.questions.length}
          </div>

          {!isLastStep && (
            <button
              onClick={() => {
                if (formData[currentQuestion.id]) {
                  setCurrentStep(prev => prev + 1)
                }
              }}
              disabled={!formData[currentQuestion.id] || submitting || isLoading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next <ChevronRight size={16} />
            </button>
          )}

          {isLastStep && (
            <button
              onClick={() => {
                if (formData[currentQuestion.id] && !submitting) {
                  handleAnswer(formData[currentQuestion.id])
                }
              }}
              disabled={!formData[currentQuestion.id] || submitting || isLoading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Complete <ChevronRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
