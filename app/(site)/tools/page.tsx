import type { Metadata } from 'next'
import { Zap, BarChart3 } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Tools | Syntecho',
    description: 'Business tools and calculators to help you evaluate and plan your software and AI projects.',
    url: '/tools',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Tools | Syntecho', '/tools'),
  },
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
    <main>
      <PageHero
        title="Business Tools"
        description="Interactive tools to help you evaluate, estimate, and plan your projects."
        scene="tools"
      />

      <Section tone="white">
        <FeatureGrid
          cols={2}
          items={tools.map((tool) => ({
            title: tool.title,
            href: tool.href,
            icon: tool.href.endsWith('calculator') ? 'tools' : 'ai',
            description: (
              <>
                {tool.description}
                <span className="mt-5 block font-medium" style={{ color: 'var(--rd-accent)' }}>
                  Get Started →
                </span>
              </>
            ),
          }))}
        />
      </Section>
    </main>
  )
}
