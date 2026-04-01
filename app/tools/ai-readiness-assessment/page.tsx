import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/tools/ai-readiness-assessment',
  },
  title: 'AI Readiness Assessment | Evaluate Your Automation Potential | Syntecho',
  description: 'Free assessment tool to evaluate your business readiness for AI automation and identify opportunities to reduce manual work.',
}

export default function AIReadinessAssessment() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero Section */}
      <section className="py-24 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-6">AI Readiness Assessment</h1>
            <p className="text-xl text-foreground/70 mb-8">
              Evaluate your business readiness for <Link href="/services/ai-automation-services" className="text-primary hover:underline">AI automation</Link> and identify opportunities to reduce manual work, improve efficiency, and scale operations using <Link href="/services/custom-software-development-services" className="text-primary hover:underline">custom software</Link> systems.
            </p>
            <div className="flex gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Start Your Assessment <ArrowRight size={18} />
              </Link>
              <Link href="/services/ai-automation-services" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors">
                Learn About AI Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Assess */}
      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">What We Evaluate</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-lg border border-border/50 p-8">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Current Processes</h3>
                  <p className="text-foreground/70">Analysis of your existing workflows, manual tasks, and bottlenecks that could benefit from automation.</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-lg border border-border/50 p-8">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Technology Readiness</h3>
                  <p className="text-foreground/70">Assessment of your current tech stack, data quality, and systems integration readiness for AI implementation.</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-lg border border-border/50 p-8">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Opportunity Identification</h3>
                  <p className="text-foreground/70">Prioritized opportunities for AI automation that deliver highest ROI and operational impact for your business.</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-lg border border-border/50 p-8">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Implementation Roadmap</h3>
                  <p className="text-foreground/70">Customized roadmap showing phased implementation approach, timeline, and resource requirements for your AI projects.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Expected Outcomes</h2>
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20 p-8">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground/80">Clear understanding of which manual processes can be automated with AI</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground/80">Prioritized list of high-ROI automation opportunities</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground/80">Realistic assessment of implementation timeline and resource needs</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground/80">Estimated cost savings and efficiency gains from implementation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground/80">Customized roadmap for phased AI automation implementation</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">Ready to Assess Your AI Readiness?</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Get a comprehensive evaluation of your automation potential and a customized roadmap for AI implementation.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:bg-primary/90 transition-colors">
            Start Your Free Assessment <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Related Services & Resources */}
      <section className="py-16 px-4 bg-gradient-to-b from-transparent via-primary/5 to-transparent border-t border-border/30">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Explore AI Automation Services & Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border/50 bg-card/30">
              <h3 className="font-semibold text-foreground mb-2"><Link href="/services/ai-automation-services" className="text-primary hover:underline">AI Automation Services</Link></h3>
              <p className="text-sm text-foreground/70">Design and implement practical AI automation systems that reduce manual work and improve operations.</p>
            </div>
            <div className="p-6 rounded-lg border border-border/50 bg-card/30">
              <h3 className="font-semibold text-foreground mb-2"><Link href="/services/custom-software-development-services" className="text-primary hover:underline">Custom Software Development</Link></h3>
              <p className="text-sm text-foreground/70">Build AI-native custom platforms engineered around your specific workflows and business model.</p>
            </div>
            <div className="p-6 rounded-lg border border-border/50 bg-card/30">
              <h3 className="font-semibold text-foreground mb-2"><Link href="/services/api-integration-services" className="text-primary hover:underline">API Integration Services</Link></h3>
              <p className="text-sm text-foreground/70">Connect your systems so AI automation can flow intelligently across all platforms.</p>
            </div>
            <div className="p-6 rounded-lg border border-border/50 bg-card/30">
              <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/sales-automation-system" className="text-primary hover:underline">Sales Automation System</Link></h3>
              <p className="text-sm text-foreground/70">AI-powered pipeline management, lead scoring, and deal acceleration platform.</p>
            </div>
            <div className="p-6 rounded-lg border border-border/50 bg-card/30">
              <h3 className="font-semibold text-foreground mb-2"><Link href="/resources/ai-automation-cost" className="text-primary hover:underline">AI Automation Cost Guide</Link></h3>
              <p className="text-sm text-foreground/70">Understand what AI automation costs and what factors drive implementation pricing.</p>
            </div>
            <div className="p-6 rounded-lg border border-border/50 bg-card/30">
              <h3 className="font-semibold text-foreground mb-2"><Link href="/resources/what-is-ai-automation" className="text-primary hover:underline">What is AI Automation?</Link></h3>
              <p className="text-sm text-foreground/70">Learn how AI automation differs from traditional RPA and what it can do for your business.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
