'use client'

import { useRouter } from 'next/navigation'
import { MultiStepForm } from '@/components/forms/multi-step-form'
import { FormConfig, FormData } from '@/lib/form-configs/types'
import { calculateLeadScore } from '@/lib/lead-scoring'

interface FormWrapperProps {
  config: FormConfig
}

export function FormWrapper({ config }: FormWrapperProps) {
  const router = useRouter()

  const handleComplete = async (data: FormData) => {
    // Calculate lead score based on form responses
    const leadScore = calculateLeadScore(data)

    try {
      // Submit form data to API with lead score
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          leadScore: leadScore.total,
          leadCategory: leadScore.category,
          projectRangeMin: leadScore.projectRange.min,
          projectRangeMax: leadScore.projectRange.max,
        }),
      })

      if (!response.ok) {
        throw new Error('Form submission failed')
      }

      // Redirect to thank you page with lead score data
      const searchParams = new URLSearchParams({
        type: config.id,
        email: String(data.email) || '',
        score: String(leadScore.total),
        category: leadScore.category,
        rangeMin: String(leadScore.projectRange.min),
        rangeMax: String(leadScore.projectRange.max),
      })

      router.push(`/qualify/thank-you?${searchParams.toString()}`)
    } catch (error) {
      console.error('[v0] Form completion error:', error)
      // Still redirect to thank you on error with lead score
      const searchParams = new URLSearchParams({
        type: config.id,
        email: String(data.email) || '',
        score: String(leadScore.total),
        category: leadScore.category,
        rangeMin: String(leadScore.projectRange.min),
        rangeMax: String(leadScore.projectRange.max),
      })
      router.push(`/qualify/thank-you?${searchParams.toString()}`)
    }
  }

  return <MultiStepForm config={config} onComplete={handleComplete} />
}
