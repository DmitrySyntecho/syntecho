import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Readiness Assessment | Syntecho',
  description: 'Assess your business readiness for AI automation and identify automation opportunities with our free assessment tool.',
}

export default function AIReadinessAssessment() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-4">AI Readiness Assessment</h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Evaluate your business readiness for AI automation and identify opportunities to reduce manual work and improve efficiency.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card/50 p-8 mb-12">
            <p className="text-foreground/80 mb-6">
              Start your free assessment to receive a personalized report with AI automation recommendations for your business.
            </p>
            <div className="bg-background rounded p-6">
              <p className="text-sm text-foreground/60">Assessment form component will be loaded here</p>
            </div>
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
            <a href="/" className="text-foreground/60 hover:text-foreground transition-colors">
              Back to Home
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
