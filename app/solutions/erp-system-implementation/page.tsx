import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/solutions/erp-system-implementation',
  },
  title: 'ERP System Implementation | Syntecho',
  description: 'Enterprise resource planning system implementation and integration for large organizations.',
}

export default function ERPSystemImplementation() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">ERP System Implementation</h1>
          <p className="text-xl text-foreground/70 mb-8">Enterprise resource planning implementation and integration for large organizations.</p>
          
          <div className="prose prose-invert max-w-none mb-12">
            <h2 className="text-2xl font-bold mt-8 mb-4">What We Build</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Odoo ERP implementation</li>
              <li>NetSuite customization</li>
              <li>SAP integration</li>
              <li>System migration</li>
              <li>Post-implementation support</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Expected Outcomes</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Unified business operations</li>
              <li>Real-time visibility</li>
              <li>Process standardization</li>
              <li>Scalable infrastructure</li>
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
