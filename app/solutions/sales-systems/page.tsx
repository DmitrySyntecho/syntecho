import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, TrendingUp, BarChart3, CheckCircle2, Zap } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Sales Systems | Pipeline Automation & Revenue Operations | Syntecho',
  description: 'Custom sales systems for pipeline management, deal tracking, and revenue operations. Accelerate sales cycles with automation and intelligence.',
  keywords: 'sales systems, pipeline automation, CRM integration, revenue operations, sales automation',
  openGraph: {
    title: 'Sales Systems | Syntecho',
    description: 'Custom sales systems engineered for revenue growth.',
    type: 'website',
    url: 'https://syntecho.com/solutions/sales-systems',
  },
}

export default function SalesSystemsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-semibold text-primary mb-6">
              <TrendingUp size={16} />
              Sales Systems
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Accelerate Sales with Systems Engineering
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl mx-auto">
              Custom sales systems that automate pipeline management, improve forecast accuracy, and accelerate deal cycles. Built on proven integrations and optimized workflows.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">Sales System Components</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Pipeline Automation',
                description: 'Automated deal tracking, stage progression, and forecast updates that keep sales teams aligned and leadership informed.',
              },
              {
                title: 'CRM Integration',
                description: 'Seamless integration with Salesforce, HubSpot, or custom platforms. Data flows automatically between systems.',
              },
              {
                title: 'Intelligence & Analytics',
                description: 'Real-time dashboards and predictive analytics that surface sales opportunities and risk early.',
              },
              {
                title: 'Workflow Automation',
                description: 'Automated follow-ups, notifications, and task creation that keep deals moving forward without manual effort.',
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="p-6 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <CheckCircle2 className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Approach</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Analyze', desc: 'Understand your sales process and pain points' },
              { step: '2', title: 'Design', desc: 'Design custom systems and integrations' },
              { step: '3', title: 'Build', desc: 'Implement and configure platforms' },
              { step: '4', title: 'Optimize', desc: 'Continuously improve based on metrics' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="relative">
                  <div className="text-5xl font-bold text-primary/20 mb-2">{item.step}</div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/60">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready to Engineer Your Sales System?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance">Start with a free assessment of your sales operations.</p>
            <Link href="/assessment" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all">
              Start Assessment <ArrowRight size={20} className="ml-2" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
