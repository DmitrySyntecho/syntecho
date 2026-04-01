import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Zap, Cog, BarChart3, Brain, Lock } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/solutions',
  },
  title: 'Business System Solutions | Sales, Operations, ERP, AI Automation | Syntecho',
  description: 'Enterprise business system solutions from Syntecho: Sales Automation, Operations Management, ERP Implementation, Client Portals, Business Intelligence, and AI Business Automation.',
}

const solutions = [
  {
    icon: Zap,
    title: 'Sales Automation System',
    description: 'Pipeline automation and revenue operations',
    href: '/solutions/sales-automation-system',
  },
  {
    icon: Cog,
    title: 'Operations Management System',
    description: 'Order fulfillment and logistics workflows',
    href: '/solutions/operations-management-system',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence Dashboard',
    description: 'Financial reporting and data visualization',
    href: '/solutions/business-intelligence-dashboard',
  },
  {
    icon: Brain,
    title: 'AI Business Automation System',
    description: 'Intelligent workflow automation',
    href: '/solutions/ai-business-automation-system',
  },
  {
    icon: Lock,
    title: 'Client Portal System',
    description: 'Customer-facing dashboards and tools',
    href: '/solutions/client-portal-system',
  },
  {
    icon: Cog,
    title: 'ERP System Implementation',
    description: 'Enterprise resource planning systems',
    href: '/solutions/erp-system-implementation',
  },
]

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Business System Solutions</h1>
          <p className="text-xl text-foreground/70 mb-12 max-w-3xl">
            Enterprise-grade business systems engineered for execution.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution, i) => {
              const Icon = solution.icon
              return (
                <Link key={i} href={solution.href}>
                  <div className="p-6 rounded-lg border border-border hover:border-primary transition-all">
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <h2 className="text-xl font-bold mb-2">{solution.title}</h2>
                    <p className="text-foreground/60 text-sm">{solution.description}</p>
                    <ArrowRight className="w-4 h-4 mt-4 text-primary" />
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
