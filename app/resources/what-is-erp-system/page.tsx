import Link from 'next/link'
import type { Metadata } from 'next'
import { Database, Zap, TrendingUp, BarChart3, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/what-is-erp-system',
  },
  title: 'What is an ERP System? | Enterprise Resource Planning Definition | Syntecho',
  description: 'Understand what ERP systems are, how they work, and why businesses use them. Compare ERP, CRM, and accounting software.',
  keywords: 'what is erp, erp system, enterprise resource planning, erp definition, erp software, erp system definition',
}

export default function WhatIsERPSystem() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-20 md:py-32 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
              <div className="h-1.5 w-1.5 bg-green-500 rounded-full" />
              <span className="text-xs font-medium uppercase tracking-wider text-primary">Resources</span>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground mb-6">
              What is an ERP System?
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-lg text-foreground/70 max-w-2xl mb-8">
              An ERP (Enterprise Resource Planning) system is unified business software that connects finance, operations, sales, inventory, and HR in one platform. It eliminates data silos and enables real-time decision-making. For businesses not ready for full ERP, a <Link href="/solutions/operations-management-system" className="text-primary hover:underline">custom operations management system</Link> can deliver similar visibility with less complexity.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/services/erp-implementation-services" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
                Explore ERP Implementation <ArrowRight size={18} />
              </Link>
              <Link href="/services/erp-consulting-services" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5">
                ERP Consulting
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 px-6 bg-card/30">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12">Core ERP Modules</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: BarChart3, title: 'Finance & Accounting', desc: 'General ledger, accounts payable/receivable, budgeting, and financial reporting.' },
              { icon: Database, title: 'Inventory & Procurement', desc: 'Stock management, purchase orders, supplier tracking, and warehouse operations.' },
              { icon: TrendingUp, title: 'Sales & Order Management', desc: 'Quote generation, order processing, fulfillment tracking, and revenue recognition.' },
              { icon: Zap, title: 'Operations & Manufacturing', desc: 'Production planning, job costing, resource scheduling, and quality control.' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="flex gap-4 p-6 rounded-lg border border-border/50">
                  <item.icon size={28} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12">ERP vs. Individual Systems</h2>
          </FadeIn>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 font-bold text-foreground">Aspect</th>
                  <th className="text-left p-4 font-bold text-foreground">ERP System</th>
                  <th className="text-left p-4 font-bold text-foreground">Individual Systems</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { aspect: 'Data Integration', erp: 'Unified database', individual: 'Multiple disconnected systems' },
                  { aspect: 'Reporting', erp: 'Unified reporting across all functions', individual: 'Data reconciliation needed' },
                  { aspect: 'Implementation', erp: 'More complex upfront', individual: 'Faster initial setup' },
                  { aspect: 'Customization', erp: 'More flexibility in custom builds', individual: 'Limited integration options' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border/30">
                    <td className="p-4 font-bold text-foreground">{row.aspect}</td>
                    <td className="p-4 text-foreground/70">{row.erp}</td>
                    <td className="p-4 text-foreground/70">{row.individual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 border-t border-border/30">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">ERP Services, Solutions & Resources</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/erp-implementation-services" className="text-primary hover:underline">ERP Implementation Services</Link></h3>
                <p className="text-sm text-foreground/70">Full-cycle ERP implementation including configuration, data migration, training, and go-live.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/erp-consulting-services" className="text-primary hover:underline">ERP Consulting Services</Link></h3>
                <p className="text-sm text-foreground/70">ERP selection, readiness assessment, and strategic planning before implementation begins.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/odoo-integration-services" className="text-primary hover:underline">Odoo Integration Services</Link></h3>
                <p className="text-sm text-foreground/70">Extend and connect your Odoo ERP to portals, tools, and third-party platforms.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/erp-system-implementation" className="text-primary hover:underline">ERP System Implementation Solution</Link></h3>
                <p className="text-sm text-foreground/70">Structured ERP implementation package designed for mid-market businesses.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/resources/erp-implementation-cost" className="text-primary hover:underline">ERP Implementation Cost Guide</Link></h3>
                <p className="text-sm text-foreground/70">Understand ERP pricing from $50K to $2M+ and what drives implementation cost.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/comparisons/odoo-vs-netsuite" className="text-primary hover:underline">Odoo vs. NetSuite Comparison</Link></h3>
                <p className="text-sm text-foreground/70">Compare the two most popular mid-market ERP systems side by side.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 px-6 text-center border-t border-border/50">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Implement an ERP System?</h2>
            <p className="text-foreground/70 mb-4">Let's discuss whether an ERP system is right for your business and what implementation looks like.</p>
            <p className="text-sm text-foreground/60 mb-8">
              As a <Link href="/" className="text-primary hover:underline">custom software development company</Link>, Syntecho has implemented ERPs and built alternative custom operations management systems for hundreds of businesses.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
              Talk to ERP Experts <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
