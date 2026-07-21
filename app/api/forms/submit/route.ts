import { NextRequest, NextResponse } from 'next/server'
import { sendToCtm } from '@/lib/ctm-server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()

    // Validate required fields (phone required for CTM FormReactor)
    if (!formData.email || !formData.name) {
      return NextResponse.json(
        { error: 'Email and name are required' },
        { status: 400 }
      )
    }

    const phoneDigits = String(formData.phone ?? formData.ctm?.phone_number ?? '').replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number.' },
        { status: 400 }
      )
    }

    // Forward to CTM only if browser did not already submit (SOP §6.1).
    if (!formData.ctmClientSubmitted) {
      await sendToCtm(formData.ctm)
    }

    // Here you can integrate with:
    // - Email service (send confirmation to user)
    // - CRM (create lead in Salesforce, HubSpot, etc.)
    // - Database (store form submission)
    // - Webhook (send to external service)

    console.log('[v0] Form submission received:', {
      formType: formData.formType,
      email: formData.email,
      timestamp: new Date().toISOString(),
    })

    // Return success with next steps
    return NextResponse.json({
      success: true,
      message: 'Form submitted successfully',
      data: {
        formType: formData.formType,
        email: formData.email,
      },
    })
  } catch (error) {
    console.error('[v0] Form submission error:', error)
    return NextResponse.json(
      { error: 'Failed to process form submission' },
      { status: 500 }
    )
  }
}
