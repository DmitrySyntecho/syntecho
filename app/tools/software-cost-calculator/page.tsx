import Link from 'next/link'
import type { Metadata } from 'next'
import { SoftwareProjectEstimator } from '@/components/estimator/software-project-estimator'

export const metadata: Metadata = {
  title: 'Software Cost Calculator | Syntecho',
  description: 'Calculate the cost of your custom software development project with our interactive cost calculator.',
}

export default function SoftwareCostCalculator() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-4">Software Development Cost Calculator</h1>
            <p className="text-xl text-foreground/70">
              Get an instant estimate for your custom software project.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card/50 p-8">
            <SoftwareProjectEstimator mode="full" />
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-4">How It Works</h2>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">1.</span>
                  <span>Answer questions about your project scope and complexity</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">2.</span>
                  <span>Provide details on timeline, team requirements, and integrations</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">3.</span>
                  <span>Get an instant cost estimate based on industry standards</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">4.</span>
                  <span>Schedule a consultation to refine and finalize your project</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Next Steps</h2>
              <div className="space-y-4">
                <p className="text-foreground/70">
                  After getting your estimate, our team will:
                </p>
                <ul className="space-y-2 text-foreground/70">
                  <li>- Review your project requirements in detail</li>
                  <li>- Provide a refined scope and timeline</li>
                  <li>- Discuss team composition and engagement model</li>
                  <li>- Answer any questions about the project</li>
                </ul>
                <Link href="/contact" className="inline-block mt-6 px-6 py-3 bg-primary text-primary-foreground rounded font-bold hover:bg-primary/90 transition-all">
                  Schedule a Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
