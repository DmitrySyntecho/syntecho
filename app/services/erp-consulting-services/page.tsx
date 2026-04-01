import Link from 'next/link'
import type { Metadata } from 'next'
import { TrendingUp, CheckCircle2, AlertCircle, BarChart3, Clock, Workflow, FileText, ArrowRight, Database, Layers } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/services/erp-consulting-services',
  },
  title: 'ERP Consulting Services | System Implementation & Optimization | Syntecho',
  description: 'ERP consulting services for Odoo, NetSuite, SAP and custom ERP systems. We help businesses select, implement, integrate, and optimize their enterprise resource planning platforms.',
  keywords: 'erp consulting, erp consulting services, erp implementation consulting, enterprise resource planning consulting, odoo consulting, netsuite consulting',
  openGraph: {
    title: 'ERP Consulting Services for Enterprise Systems | Syntecho',
    description: 'Strategic ERP consulting for system selection, implementation, integration, and optimization.',
    type: 'website',
  },
}

export default function ERPConsulting() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <div className="mb-6 flex items-center gap-2">
              <div className="h-1 w-12 bg-primary" />
              <span className="text-sm font-medium uppercase tracking-wider text-primary">ERP Systems</span>
            </div>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">
              ERP Consulting Services
            </h1>
            <p className="mt-6 text-lg text-foreground/70 max-w-2xl leading-relaxed">
              Strategic ERP consulting for business-critical system selection, implementation, integration, and optimization. We work with Odoo, NetSuite, SAP, and custom ERP platforms to streamline operations and maximize ROI.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium hover:bg-primary/90 transition-colors">
                Start ERP Project <ArrowRight size={16} />
              </Link>
              <Link href="/tools/software-cost-calculator" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 font-medium hover:bg-card/50 transition-colors">
                Get ERP Cost Estimate
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 border-t border-border/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Our ERP Consulting Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: Workflow, title: 'ERP Selection & Strategy', desc: 'Evaluate platforms and design implementation roadmaps aligned with business goals' },
                { icon: Database, title: 'System Implementation', desc: 'End-to-end ERP deployment with data migration, configuration, and team training' },
                { icon: Layers, title: 'Integration & Customization', desc: 'Connect ERP to other business systems and build custom modules for unique workflows' },
                { icon: TrendingUp, title: 'Optimization & Support', desc: 'Ongoing system optimization, performance tuning, and post-implementation support' },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-lg bg-card/50 border border-border/50 hover:border-primary/30 transition-colors">
                  <item.icon size={28} className="text-primary mb-3" />
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 bg-card/30">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Transform Your Business Systems?</h2>
            <p className="text-foreground/70 mb-8">Get expert guidance on ERP selection, implementation, and optimization.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-medium hover:bg-primary/90 transition-colors">
              Schedule Consultation <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
