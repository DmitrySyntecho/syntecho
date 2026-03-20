import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Wrench, BarChart3, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Internal Tools | Custom Dashboards & Reporting Platforms | Syntecho',
  description: 'Custom internal tools and dashboards that give your teams visibility and control over business data. Build dashboards, reporting tools, and internal platforms.',
  keywords: 'internal tools, dashboards, reporting platforms, business intelligence, custom tools',
  openGraph: {
    title: 'Internal Tools | Syntecho',
    description: 'Custom tools engineered for team empowerment.',
    type: 'website',
    url: 'https://syntecho.com/solutions/internal-tools',
  },
}

export default function InternalToolsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-semibold text-primary mb-6">
              <Wrench size={16} />
              Internal Tools
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Empower Your Teams with Custom Tools
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl mx-auto">
              Custom dashboards, reporting tools, and internal platforms that give your teams visibility, control, and the ability to execute faster.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/20">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">Internal Tool Components</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Real-Time Dashboards',
                description: 'Live dashboards that surface key metrics, KPIs, and alerts that matter to your business.',
              },
              {
                title: 'Custom Reporting',
                description: 'Flexible reporting tools that let teams generate insights without depending on IT or analytics.',
              },
              {
                title: 'Data Visualization',
                description: 'Interactive visualizations that make complex data easy to understand and actionable.',
              },
              {
                title: 'Team Collaboration',
                description: 'Built-in collaboration features that help teams share insights and take action together.',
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
              { step: '1', title: 'Listen', desc: 'Understand team needs and pain points' },
              { step: '2', title: 'Design', desc: 'Design intuitive user experiences' },
              { step: '3', title: 'Build', desc: 'Build custom tools and integrations' },
              { step: '4', title: 'Support', desc: 'Provide training and ongoing support' },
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
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready to Build Custom Tools?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance">Start with a free assessment of your team needs and data infrastructure.</p>
            <Link href="/assessment" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all">
              Start Assessment <ArrowRight size={20} className="ml-2" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
