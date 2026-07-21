'use client'

import { useRouter } from 'next/navigation'
import { MultiStepForm } from '@/components/forms/multi-step-form'
import { FormConfig, FormData } from '@/lib/form-configs/types'
import { calculateLeadScore } from '@/lib/lead-scoring'
import { getCtmEmbedUrl, waitForCtmVisitorSid, submitToCtm, type CtmSubmission } from '@/lib/ctm-client'

const stringify = (v: string | string[] | undefined) => (Array.isArray(v) ? v.join(', ') : v ?? '')

interface FormWrapperProps {
  config: FormConfig
}

export function FormWrapper({ config }: FormWrapperProps) {
  const router = useRouter()

  const handleComplete = async (data: FormData) => {
    // Calculate lead score based on form responses
    const leadScore = calculateLeadScore(data)

    // Forward to CTM FormReactor. Build a readable summary + custom fields from
    // every answer (excluding contact + bookkeeping keys).
    const skip = new Set(['name', 'email', 'phone', 'formType', 'submittedAt'])
    const custom: Record<string, string> = {}
    const summaryParts: string[] = []
    for (const [key, value] of Object.entries(data)) {
      if (skip.has(key)) continue
      const v = stringify(value as string | string[] | undefined)
      if (!v) continue
      custom[key] = v
      summaryParts.push(`${key}: ${v}`)
    }
    custom.form_type = config.id
    custom.lead_score = String(leadScore.total)
    custom.lead_category = leadScore.category
    const visitorSid = await waitForCtmVisitorSid()
    const ctm: CtmSubmission = {
      caller_name: stringify(data.name),
      email: stringify(data.email),
      phone_number: stringify(data.phone),
      message: summaryParts.join('\n'),
      custom,
      visitor_sid: visitorSid,
      embed_url: getCtmEmbedUrl(),
    }
    const ctmOk = await submitToCtm(ctm)

    try {
      // Submit form data to API with lead score; CTM already posted client-side when possible.
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          leadScore: leadScore.total,
          leadCategory: leadScore.category,
          projectRangeMin: leadScore.projectRange.min,
          projectRangeMax: leadScore.projectRange.max,
          ctmClientSubmitted: ctmOk,
          ctm,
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
