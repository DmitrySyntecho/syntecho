import Link from 'next/link'
import type { Metadata } from 'next'
import { SoftwareProjectEstimator } from '@/components/estimator/software-project-estimator'

export const metadata: Metadata = {
  alternates: {
    canonical: '/tools/software-cost-calculator',
  },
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
                  <span>Answer questions about your <Link href="/services/custom-software-development-services" className="text-primary hover:underline">custom software</Link> scope and complexity</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">2.</span>
                  <span>Provide details on timeline, team requirements, and <Link href="/services/api-integration-services" className="text-primary hover:underline">integrations</Link></span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">3.</span>
                  <span>Get an instant cost estimate based on industry standards</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">4.</span>
                  <span>Schedule a consultation to refine your <Link href="/services/custom-software-development-services" className="text-primary hover:underline">custom software development</Link> project</span>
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

          <div className="mt-16 pt-12 border-t border-foreground/10">
            <h2 className="text-2xl font-bold mb-8">Explore Services & Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/custom-software-development-services" className="text-primary hover:underline">Custom Software Development</Link></h3>
                <p className="text-sm text-foreground/70">Strategic software systems engineered around your business model and growth trajectory.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/ai-automation-services" className="text-primary hover:underline">AI Automation Services</Link></h3>
                <p className="text-sm text-foreground/70">Build AI-driven automation into your custom software to reduce manual work at scale.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/sales-automation-system" className="text-primary hover:underline">Sales Automation System</Link></h3>
                <p className="text-sm text-foreground/70">Custom revenue operations platform for pipeline management and deal acceleration.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/operations-management-system" className="text-primary hover:underline">Operations Management System</Link></h3>
                <p className="text-sm text-foreground/70">Custom platform for order fulfillment, scheduling, and end-to-end operations.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/resources/custom-software-development-cost" className="text-primary hover:underline">Software Development Cost Guide</Link></h3>
                <p className="text-sm text-foreground/70">Detailed breakdown of what factors into custom software pricing and budget planning.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/comparisons/custom-software-vs-saas" className="text-primary hover:underline">Custom Software vs. SaaS</Link></h3>
                <p className="text-sm text-foreground/70">Compare building custom to using off-the-shelf software and when each approach makes sense.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
