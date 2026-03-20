import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Zap, BarChart3, Cog, Brain, Wrench } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Business System Solutions | Sales, Operations, Finance & AI Automation | Syntecho',
  description: 'Custom business system solutions for sales operations, order management, finance automation, and AI-powered workflows. Systems engineering for enterprise execution.',
  keywords: 'business systems, sales systems, operations systems, finance automation, AI automation systems, internal tools',
  openGraph: {
    title: 'Business System Solutions | Syntecho',
    description: 'Enterprise business system solutions engineered for execution.',
    type: 'website',
    url: 'https://syntecho.com/solutions',
  },
}

const solutions = [
  {
    icon: Zap,
    title: 'Sales Systems',
    description: 'Pipeline automation, deal tracking, and revenue operations systems that accelerate deal cycles and improve forecast accuracy.',
    href: '/solutions/sales-systems',
  },
  {
    icon: Cog,
    title: 'Operations Systems',
    description: 'Order fulfillment, scheduling, logistics, and operational workflows that reduce manual work and improve execution speed.',
    href: '/solutions/operations-systems',
  },
  {
    icon: BarChart3,
    title: 'Finance Systems',
    description: 'Accounting automation, expense management, and financial reporting systems that close books faster and improve controls.',
    href: '/solutions/finance-systems',
  },
  {
    icon: Brain,
    title: 'AI Automation Systems',
    description: 'Intelligent workflow automation with AI agents that handle repetitive tasks, improve accuracy, and scale operations.',
    href: '/solutions/ai-automation-systems',
  },
  {
    icon: Wrench,
    title: 'Internal Tools',
    description: 'Custom dashboards, reporting tools, and internal platforms that give teams visibility and control over business data.',
    href: '/solutions/internal-tools',
  },
]

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Business Systems Built for Execution
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl mx-auto">
              We engineer custom systems for sales, operations, finance, and AI automation. Systems that reduce manual work, improve accuracy, and accelerate growth.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, i) => {
              const Icon = solution.icon
              return (
                <FadeIn key={i} delay={i * 50}>
                  <Link href={solution.href}>
                    <div className="h-full p-8 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all duration-200 group cursor-pointer">
                      <Icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                      <h2 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {solution.title}
                      </h2>
                      <p className="text-foreground/70 mb-6 leading-relaxed">
                        {solution.description}
                      </p>
                      <div className="flex items-center gap-2 text-primary font-semibold group-hover:translate-x-1 transition-transform">
                        Learn More <ArrowRight size={18} />
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready to Engineer Your Systems?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
              Start with a free assessment. We'll analyze your business, design custom systems, and build the infrastructure you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all">
                Start Assessment <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all">
                Contact Sales
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
