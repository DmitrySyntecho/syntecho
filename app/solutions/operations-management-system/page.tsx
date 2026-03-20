import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Operations Management System | Syntecho',
  description: 'Custom operations management systems for order fulfillment, scheduling, and logistics automation.',
}

export default function OperationsManagementSystem() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Operations Management System</h1>
          <p className="text-xl text-foreground/70 mb-8">Order fulfillment, scheduling, and operational workflow automation.</p>
          
          <div className="prose prose-invert max-w-none mb-12">
            <h2 className="text-2xl font-bold mt-8 mb-4">What We Build</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Order management and fulfillment tracking</li>
              <li>Scheduling and resource allocation</li>
              <li>Logistics and delivery systems</li>
              <li>Inventory integration</li>
              <li>Operational dashboards</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Expected Outcomes</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Reduced manual processing</li>
              <li>Faster fulfillment cycles</li>
              <li>Better resource utilization</li>
              <li>Improved operational visibility</li>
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
