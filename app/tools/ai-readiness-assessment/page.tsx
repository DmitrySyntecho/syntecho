'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormModal } from '@/components/forms/form-modal'
import { aiAutomationFormConfig } from '@/lib/form-configs'

export default function AIReadinessAssessment() {
  const router = useRouter()

  const handleFormComplete = async (formData: any) => {
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      if (response.ok) {
        router.push('/tools/ai-readiness-assessment/results')
      }
    } catch (error) {
      console.error('Form submission error:', error)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-4">AI Readiness Assessment</h1>
            <p className="text-xl text-foreground/70">
              Evaluate your business readiness for AI automation and identify opportunities to reduce manual work and improve efficiency.
            </p>
          </div>
          <FormModal config={aiAutomationFormConfig} onComplete={handleFormComplete} />
        </div>
      </section>
    </main>
  )
}

          <div className="rounded-lg border border-border bg-card/50 p-8">
            <QualificationForm />
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold mb-3">Automated Analysis</h3>
              <p className="text-foreground/60 text-sm">
                Our assessment analyzes your business complexity, team size, and current systems to identify automation opportunities.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold mb-3">Personalized Report</h3>
              <p className="text-foreground/60 text-sm">
                Receive a detailed report with recommendations, implementation priorities, and expected ROI for AI initiatives.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold mb-3">Strategy Session</h3>
              <p className="text-foreground/60 text-sm">
                Schedule a follow-up call to discuss results, answer questions, and plan next steps for implementation.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/" className="text-foreground/60 hover:text-foreground transition-colors">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
