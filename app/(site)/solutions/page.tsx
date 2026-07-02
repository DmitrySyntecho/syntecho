import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Zap, Cog, BarChart3, Brain, Lock, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/solutions',
  },
  title: 'Business System Solutions | Syntecho',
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
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)' }} />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left */}
            <div className="flex flex-col gap-5">
              <FadeIn><span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Solutions</span></FadeIn>
              <FadeIn delay={100}><h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">Business System Solutions Built to Scale</h1></FadeIn>
              <FadeIn delay={180}><p className="text-lg text-muted-foreground leading-relaxed max-w-xl">Enterprise-grade business systems engineered for execution — from AI automation and ERP implementation to client portals and business intelligence.</p></FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Pre-scoped solutions with proven architecture and delivery',
                    'Customized to your workflows, integrations, and data',
                    'From pilot to production in defined sprint cycles',
                    'Full code ownership — no vendor lock-in ever',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={330}>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90">
                    Discuss Your Project <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/tools/ai-readiness-assessment" className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10">
                    Get an Assessment
                  </Link>
                </div>
              </FadeIn>
            </div>
            {/* Right: solution previews */}
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {solutions.slice(0, 4).map((s) => {
                const Icon = s.icon
                return (
                  <Link key={s.title} href={s.href} className="rounded-xl border border-border/50 bg-card/60 p-5 backdrop-blur-sm hover:border-primary/40 transition-colors group">
                    <Icon className="h-6 w-6 text-primary mb-3" />
                    <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{s.title}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{s.description}</div>
                  </Link>
                )
              })}
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">All Solutions</h2>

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
