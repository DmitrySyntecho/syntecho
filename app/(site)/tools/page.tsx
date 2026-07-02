import Link from 'next/link'
import type { Metadata } from 'next'
import { Zap, BarChart3 } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/tools',
  },
  title: 'Tools | Syntecho',
  description: 'Business tools and calculators to help you evaluate and plan your software and AI projects.',
}

export default function ToolsPage() {
  const tools = [
    {
      icon: BarChart3,
      title: 'Software Cost Calculator',
      description: 'Calculate the estimated cost of your custom software development project',
      href: '/tools/software-cost-calculator',
    },
    {
      icon: Zap,
      title: 'AI Readiness Assessment',
      description: 'Evaluate your business readiness for AI automation',
      href: '/tools/ai-readiness-assessment',
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Business Tools</h1>
          <p className="text-xl text-foreground/70 mb-12">
            Interactive tools to help you evaluate, estimate, and plan your projects.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tools.map((tool, i) => {
              const Icon = tool.icon
              return (
                <Link key={i} href={tool.href}>
                  <div className="p-8 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all h-full">
                    <Icon className="w-12 h-12 text-primary mb-4" />
                    <h2 className="text-2xl font-bold mb-3">{tool.title}</h2>
                    <p className="text-foreground/60">{tool.description}</p>
                    <div className="mt-6 text-primary font-semibold flex items-center gap-2">
                      Get Started →
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
