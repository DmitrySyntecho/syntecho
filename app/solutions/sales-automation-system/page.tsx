import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sales Automation System | Syntecho',
  description: 'Custom sales automation systems for pipeline management, revenue operations, and deal acceleration.',
}

export default function SalesAutomationSystem() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Sales Automation System</h1>
          <p className="text-xl text-foreground/70 mb-8">Pipeline automation, revenue operations, and deal acceleration systems.</p>
          
          <div className="prose prose-invert max-w-none mb-12">
            <h2 className="text-2xl font-bold mt-8 mb-4">What We Build</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Salesforce and HubSpot customization</li>
              <li>Deal tracking and pipeline management</li>
              <li>Revenue forecasting systems</li>
              <li>Quote and proposal automation</li>
              <li>Commission calculation engines</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Expected Outcomes</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Shorter sales cycles</li>
              <li>Improved forecast accuracy</li>
              <li>Faster deal velocity</li>
              <li>Better rep productivity</li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Link href="/assessment" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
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
