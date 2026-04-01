import Link from 'next/link'
import type { Metadata } from 'next'
import { Brain, Zap, Workflow, Bot, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/what-is-ai-automation',
  },
  title: 'What is AI Automation? | Definition & Business Applications | Syntecho',
  description: 'Understand AI automation: how it works, where it creates business value, and how to implement it in your operations without replacing existing systems.',
  keywords: 'ai automation, what is ai automation, business process automation, ai workflow automation, ai automation definition, business automation',
}

export default function WhatIsAIAutomation() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-20 md:py-32 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
              <div className="h-1.5 w-1.5 bg-green-500 rounded-full" />
              <span className="text-xs font-medium uppercase tracking-wider text-primary">Resources</span>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground mb-6">
              What is AI Automation?
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-lg text-foreground/70 max-w-2xl mb-8">
              AI automation combines artificial intelligence with workflow automation to reduce manual work, improve consistency, and handle complex tasks at scale. Unlike generic RPA, AI learns patterns and makes decisions — enabling businesses to build <Link href="/solutions/sales-automation-system" className="text-primary hover:underline">sales automation systems</Link> and <Link href="/solutions/operations-management-system" className="text-primary hover:underline">operations management platforms</Link> that run themselves.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/services/ai-automation-services" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
                Explore AI Automation Services <ArrowRight size={18} />
              </Link>
              <Link href="/tools/ai-readiness-assessment" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5">
                Take AI Readiness Assessment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 px-6 bg-card/30">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12">How AI Automation Works</h2>
          </FadeIn>
          <div className="space-y-6">
            {[
              { icon: Brain, title: 'Pattern Recognition', desc: 'AI learns patterns from historical data and current workflows to understand what decisions to make.' },
              { icon: Zap, title: 'Event-Triggered Actions', desc: 'When a business event occurs (new lead, invoice received, form submitted), the AI processes it intelligently.' },
              { icon: Workflow, title: 'Multi-Step Workflows', desc: 'AI coordinates across systems, making decisions, updating records, and triggering follow-up actions.' },
              { icon: Bot, title: 'Continuous Optimization', desc: 'The system learns over time, improving accuracy and decision-making as it processes more data.' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="flex gap-4 p-6 rounded-lg border border-border/50">
                  <item.icon size={28} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12">Common AI Automation Use Cases</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Lead Qualification', desc: 'Automatically score, qualify, and route leads based on fit criteria.' },
              { title: 'Document Processing', desc: 'Extract data from documents, validate information, and route for approval.' },
              { title: 'Customer Support', desc: 'Answer common questions, route complex issues, and provide 24/7 support.' },
              { title: 'Data Entry Automation', desc: 'Extract data from emails, forms, or documents and populate systems automatically.' },
              { title: 'Invoice Processing', desc: 'Receive invoices, extract line items, validate against POs, and route for payment.' },
              { title: 'Reporting Automation', desc: 'Collect data, generate reports, and distribute insights automatically on schedule.' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 40}>
                <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/70">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 border-t border-border/30">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Explore AI Automation Services & Solutions</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/ai-automation-services" className="text-primary hover:underline">AI Automation Services</Link></h3>
                <p className="text-sm text-foreground/70">Design and implement AI-driven automation systems that reduce manual work at scale.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/api-integration-services" className="text-primary hover:underline">API Integration Services</Link></h3>
                <p className="text-sm text-foreground/70">Connect your systems so AI automation can flow intelligently across all platforms.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/custom-software-development-services" className="text-primary hover:underline">Custom Software Development</Link></h3>
                <p className="text-sm text-foreground/70">Build AI-native custom platforms engineered around your specific workflows.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/sales-automation-system" className="text-primary hover:underline">Sales Automation System</Link></h3>
                <p className="text-sm text-foreground/70">AI-powered pipeline management, lead scoring, and deal acceleration system.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/operations-management-system" className="text-primary hover:underline">Operations Management System</Link></h3>
                <p className="text-sm text-foreground/70">Automate order fulfillment, scheduling, and end-to-end operational workflows.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/resources/ai-automation-cost" className="text-primary hover:underline">AI Automation Cost Guide</Link></h3>
                <p className="text-sm text-foreground/70">Understand what AI automation implementation costs and what affects pricing.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 px-6 text-center border-t border-border/50">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Implement AI Automation?</h2>
            <p className="text-foreground/70 mb-8">Let's identify where AI automation can create the most value in your operations. Use our <Link href="/tools/ai-readiness-assessment" className="text-primary hover:underline">AI Readiness Assessment</Link> or schedule a discovery call.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
              Schedule Discovery Call <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
