import { NextRequest, NextResponse } from 'next/server'
import { calculateEstimatorScore, getBudgetEstimate, getTimelineEstimate, getComplexityLabel } from '@/lib/estimator-scoring'
import { sendToCtm } from '@/lib/ctm-server'
import type { CtmSubmission } from '@/lib/ctm-client'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface EstimatorPayload {
  // Contact
  email: string
  phone?: string

  // Estimator answers (raw)
  projectType?: string
  companySize?: string
  featuresRequired?: string[]
  timeline?: string
  budgetRange?: string
  integrationsNeeded?: string[]

  // Built client-side, forwarded to CTM FormReactor server-side.
  ctm?: CtmSubmission
}

export interface LeadRecord {
  // Identity
  id: string
  createdAt: string
  source: 'cost-estimator'

  // Contact
  contact: {
    email: string
    phone: string
  }

  // Raw estimator answers
  estimatorAnswers: {
    projectType: string
    companySize: string
    featuresRequired: string[]
    timeline: string
    budgetRange: string
    integrationsNeeded: string[]
  }

  // Computed scoring
  scoring: {
    leadScore: number
    projectComplexity: string        // 'low' | 'medium' | 'high' | 'enterprise'
    complexityLabel: string          // 'Low Complexity' | etc.
    scoreBreakdown: {
      projectType: number
      companySize: number
      features: number
      timeline: number
      budget: number
      integrations: number
    }
  }

  // Estimated project range
  estimatedRange: {
    min: number
    max: number
    label: string
    timelineLabel: string
    timelineWeeksMax: number
  }

  // Tags — for CRM segmentation and automation workflows
  tags: string[]
}

// ─── Tag builder ─────────────────────────────────────────────────────────────

function buildTags(payload: EstimatorPayload, complexity: string): string[] {
  const tags: string[] = []

  // Lead Score Category tag
  const complexityTagMap: Record<string, string> = {
    low:        'lead-score:low',
    medium:     'lead-score:medium',
    high:       'lead-score:high',
    enterprise: 'lead-score:enterprise',
  }
  if (complexityTagMap[complexity]) {
    tags.push(complexityTagMap[complexity])
  }

  // Project Type tag
  if (payload.projectType) {
    tags.push(`project-type:${payload.projectType.toLowerCase().replace(/\s+/g, '-')}`)
  }

  // Company Size tag
  if (payload.companySize) {
    tags.push(`company-size:${payload.companySize.replace(/\s+/g, '-')}`)
  }

  // Budget Range tag
  if (payload.budgetRange) {
    tags.push(`budget:${payload.budgetRange.toLowerCase().replace(/[\s$,+]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')}`)
  }

  // Source tag
  tags.push('source:cost-estimator')

  return tags
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const payload: EstimatorPayload = await request.json()

    // Validate required contact fields (phone required for CTM FormReactor)
    if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      )
    }

    const phoneDigits = String(payload.phone ?? payload.ctm?.phone_number ?? '').replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number.' },
        { status: 400 }
      )
    }

    // Forward to CTM only if browser did not already submit (SOP §6.1).
    if (!(payload as { ctmClientSubmitted?: boolean }).ctmClientSubmitted) {
      await sendToCtm(payload.ctm)
    }

    // ── Compute scoring ──────────────────────────────────────────────────────
    const score = calculateEstimatorScore({
      projectType:        payload.projectType,
      companySize:        payload.companySize,
      featuresRequired:   payload.featuresRequired,
      timeline:           payload.timeline,
      budgetRange:        payload.budgetRange,
      integrationsNeeded: payload.integrationsNeeded,
    })

    const budgetEstimate   = getBudgetEstimate(score.complexity)
    const timelineEstimate = getTimelineEstimate(score.complexity)
    const complexityLabel  = getComplexityLabel(score.complexity)

    // ── Build canonical lead record ──────────────────────────────────────────
    const leadRecord: LeadRecord = {
      id:        `est_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      source:    'cost-estimator',

      contact: {
        email: payload.email,
        phone: payload.phone || '',
      },

      estimatorAnswers: {
        projectType:        payload.projectType        || 'Not specified',
        companySize:        payload.companySize        || 'Not specified',
        featuresRequired:   payload.featuresRequired   || [],
        timeline:           payload.timeline           || 'Not specified',
        budgetRange:        payload.budgetRange        || 'Not specified',
        integrationsNeeded: payload.integrationsNeeded || [],
      },

      scoring: {
        leadScore:        score.total,
        projectComplexity: score.complexity,
        complexityLabel,
        scoreBreakdown:   score.breakdown,
      },

      estimatedRange: {
        min:              budgetEstimate.min,
        max:              budgetEstimate.max,
        label:            budgetEstimate.label,
        timelineLabel:    timelineEstimate.label,
        timelineWeeksMax: timelineEstimate.max,
      },

      tags: buildTags(payload, score.complexity),
    }

    // ── Log structured record (replace with CRM write below) ─────────────────
    console.log('[estimator] Lead record created:', JSON.stringify(leadRecord, null, 2))

    // ── CRM / Automation integration points ──────────────────────────────────
    //
    // HubSpot:
    //   POST https://api.hubapi.com/crm/v3/objects/contacts
    //   Body: { properties: { email, phone, project_type, complexity, budget_range, tags } }
    //
    // Salesforce:
    //   Use REST API to create a Lead object with custom fields mapped from leadRecord
    //
    // Webhooks / Zapier / Make:
    //   POST to your webhook URL with the full leadRecord JSON below
    //   await fetch(process.env.CRM_WEBHOOK_URL, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(leadRecord),
    //   })
    //
    // Custom Database (Postgres / Neon / Supabase):
    //   INSERT INTO leads (id, email, phone, source, estimator_answers, scoring, estimated_range, tags, created_at)
    //   VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, $7::jsonb, $8, $9)
    // ─────────────────────────────────────────────────────────────────────────

    return NextResponse.json({
      success: true,
      leadId:  leadRecord.id,
      data: {
        email:             leadRecord.contact.email,
        leadScore:         leadRecord.scoring.leadScore,
        projectComplexity: leadRecord.scoring.projectComplexity,
        complexityLabel:   leadRecord.scoring.complexityLabel,
        estimatedRange:    leadRecord.estimatedRange,
        tags:              leadRecord.tags,
      },
    })

  } catch (error) {
    console.error('[estimator] Submission error:', error)
    return NextResponse.json(
      { error: 'Failed to process estimator submission.' },
      { status: 500 }
    )
  }
}
