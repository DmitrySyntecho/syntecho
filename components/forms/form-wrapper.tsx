'use client'

import { useRouter } from 'next/navigation'
import { MultiStepForm } from '@/components/forms/multi-step-form'
import { FormConfig, FormData } from '@/lib/form-configs/types'

interface FormWrapperProps {
  config: FormConfig
}

export function FormWrapper({ config }: FormWrapperProps) {
  const router = useRouter()

  const handleComplete = async (data: FormData) => {
    try {
      // Submit form data to API
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Form submission failed')
      }

      // Redirect to thank you page with iClosed calendar
      const searchParams = new URLSearchParams({
        type: config.id,
        email: String(data.email) || '',
      })

      router.push(`/qualify/thank-you?${searchParams.toString()}`)
    } catch (error) {
      console.error('[v0] Form completion error:', error)
      // Still redirect to thank you on error to show calendar
      const searchParams = new URLSearchParams({
        type: config.id,
        email: String(data.email) || '',
      })
      router.push(`/qualify/thank-you?${searchParams.toString()}`)
    }
  }

  return <MultiStepForm config={config} onComplete={handleComplete} />
}
