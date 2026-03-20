import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, DollarSign, BarChart3, CheckCircle2, Zap } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Finance Systems | Accounting Automation & Financial Infrastructure | Syntecho',
  description: 'Custom finance systems for accounting automation, expense management, and financial reporting. Close books faster and improve controls.',
  keywords: 'finance systems, accounting automation, financial reporting, expense management, financial systems',
  openGraph: {
    title: 'Finance Systems | Syntecho',
    description: 'Custom finance systems engineered for control and accuracy.',
    type: 'website',
    url: 'https://syntecho.com/solutions/finance-systems',
  },
}

export default function FinanceSystemsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-semibold text-primary mb-6">
              <DollarSign size={16} />
              Finance Systems
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Build Finance Infrastructure
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl mx-auto">
              Custom finance systems that automate accounting, expense management, and reporting. Close books faster, improve accuracy, and maintain control.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">Finance System Components</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Automated Accounting',
                description: 'Automated invoice processing, receipt matching, and journal entry creation that reduces manual data entry.',
              },
              {
                title: 'Expense Management',
                description: 'Self-service expense reporting, approval workflows, and reimbursement automation with audit trails.',
              },
              {
                title: 'Financial Reporting',
                description: 'Automated financial statement generation, consolidation, and disclosure management.',
              },
              {
                title: 'Compliance & Controls',
                description: 'Built-in audit trails, segregation of duties, and compliance monitoring across all transactions.',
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
              { step: '1', title: 'Audit', desc: 'Assess current accounting processes' },
              { step: '2', title: 'Design', desc: 'Design systems and workflows' },
              { step: '3', title: 'Integrate', desc: 'Connect accounting platforms' },
              { step: '4', title: 'Monitor', desc: 'Establish controls and reporting' },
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
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready to Build Your Finance System?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance">Start with a free assessment of your financial infrastructure.</p>
            <Link href="/assessment" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all">
              Start Assessment <ArrowRight size={20} className="ml-2" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
