import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/solutions/ai-business-automation-system',
  },
  title: 'AI Business Automation System | Syntecho',
  description: 'AI-powered workflow automation systems for intelligent business process automation.',
}

export default function AIBusinessAutomationSystem() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">AI Business Automation System</h1>
          <p className="text-xl text-foreground/70 mb-8">Intelligent workflow automation with AI agents and intelligent process automation.</p>
          
          <div className="prose prose-invert max-w-none mb-12">
            <h2 className="text-2xl font-bold mt-8 mb-4">What We Build</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>AI agents for workflow automation</li>
              <li>Intelligent document processing</li>
              <li>Repetitive task automation</li>
              <li>Data extraction and classification</li>
              <li>Robotic process automation (RPA)</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Expected Outcomes</h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/70">
              <li>Reduced manual work</li>
              <li>Faster processing</li>
              <li>Higher accuracy</li>
              <li>Improved team productivity</li>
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
