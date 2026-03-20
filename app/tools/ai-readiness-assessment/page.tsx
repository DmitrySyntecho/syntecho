import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Readiness Assessment | Syntecho',
  description: 'Evaluate your business readiness for AI automation and identify automation opportunities.',
}

export default function AIReadinessAssessment() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-4">AI Readiness Assessment</h1>
            <p className="text-xl text-foreground/70">
              Evaluate your business readiness for AI automation and identify opportunities to reduce manual work and improve efficiency.
            </p>
          </div>
          
          <div className="bg-card rounded-lg border border-border p-8 mb-8">
            <p className="text-foreground/60">Assessment form coming soon.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
