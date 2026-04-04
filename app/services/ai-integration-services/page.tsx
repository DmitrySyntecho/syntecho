import type { Metadata } from 'next'
import Link from 'next/link'
import { Bot, Zap, Brain, BarChart3, Workflow, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/services/ai-integration-services',
  },
  title: 'AI Integration Services | Connect AI to Your Business Systems | Syntecho',
  description: 'Syntecho provides AI integration services that connect AI tools, models, and automation into your existing business systems, workflows, and applications.',
  keywords: 'ai integration services, ai integration company, integrate ai into business, ai system integration, business ai integration, ai api integration, ai workflow integration',
}

export default function AIAgentDevelopmentServices() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'AI Agent Development Services',
          description: 'AI agent development services to build intelligent systems that automate workflows and decision-making.',
          provider: { '@type': 'Organization', name: 'Syntecho' },
        })}
      </script>
      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="mx-auto max-w-5xl px-6">
            <FadeIn>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                <div className="h-1.5 w-1.5 bg-green-500 rounded-full" />
                <span className="text-xs font-medium uppercase tracking-wider text-primary">AI Solutions</span>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground mb-6">
                AI Integration Services for Connected Business Systems
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-lg text-foreground/70 max-w-2xl mb-8">
                AI agent development services to build intelligent systems that automate workflows and decision-making.
              </p>
            </FadeIn>
            <FadeIn delay={300}>
              <Link href="/tools/ai-readiness-assessment" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
                Start Your Assessment <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  )
}
