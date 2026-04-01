import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/solutions/client-portal-system',
  },
  title: 'Client Portal System | Syntecho',
  description: 'Custom client portal systems for customer dashboards, self-service, and engagement.',
}

export default function ClientPortalSystem() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Client Portal System</h1>
          <p className="text-xl text-foreground/70 mb-8">Customer-facing portals for self-service, visibility, and engagement.</p>
          
          <div className="prose prose-invert max-w-none mb-12">
            <h2 className="text-2xl font-bold mt-8 mb-4">What We Build</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Client dashboards</li>
              <li>Self-service request systems</li>
              <li>Project tracking portals</li>
              <li>Document management</li>
              <li>Custom branded experiences</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Expected Outcomes</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Reduced support tickets</li>
              <li>Improved client satisfaction</li>
              <li>Better visibility</li>
              <li>Stronger client relationships</li>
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
