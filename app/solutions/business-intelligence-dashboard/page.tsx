import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/solutions/business-intelligence-dashboard',
  },
  title: 'Business Intelligence Dashboard | Syntecho',
  description: 'Custom financial reporting and business intelligence dashboards for data visualization and analytics.',
}

export default function BusinessIntelligenceDashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Business Intelligence Dashboard</h1>
          <p className="text-xl text-foreground/70 mb-8">Financial reporting and data visualization for business insights.</p>
          
          <div className="prose prose-invert max-w-none mb-12">
            <h2 className="text-2xl font-bold mt-8 mb-4">What We Build</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Financial reporting dashboards</li>
              <li>Real-time KPI monitoring</li>
              <li>Data visualization and analytics</li>
              <li>Executive reporting systems</li>
              <li>Accounting automation</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Expected Outcomes</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Faster period close</li>
              <li>Better financial visibility</li>
              <li>Improved decision making</li>
              <li>Reduced reporting time</li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Link href="/tools/ai-readiness-assessment" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
