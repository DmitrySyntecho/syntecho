import Link from 'next/link'
import type { Metadata } from 'next'
import { DollarSign, TrendingUp, BarChart3, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/erp-implementation-cost',
  },
  title: 'ERP Implementation Cost Guide | ERP Pricing | Syntecho',
  description: 'ERP implementation cost breakdown. Understand pricing for Odoo, NetSuite, and custom ERP systems. See ROI potential and budget planning guide.',
  keywords: 'erp implementation cost, erp pricing, erp cost calculator, odoo implementation cost, erp system cost, enterprise resource planning cost',
}

export default function ERPImplementationCost() {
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
              ERP Implementation Cost Guide
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-lg text-foreground/70 max-w-2xl mb-8">
              Understand <Link href="/services/erp-implementation-services" className="text-primary hover:underline">ERP implementation</Link> costs, from Odoo to <Link href="/services/custom-software-development-services" className="text-primary hover:underline">fully custom systems</Link>. Budget planning, ROI analysis, and cost breakdown by implementation phase.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="flex gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
                Talk to Our ERP Experts <ArrowRight size={18} />
              </Link>
              <Link href="/services/erp-consulting-services" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5">
                Explore ERP Consulting
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 px-6 bg-card/30">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12">ERP Implementation Cost Ranges</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Small Implementation', range: '$50K - $150K', timeline: '2-4 months', desc: 'Single department, basic customization' },
              { title: 'Mid-Market Implementation', range: '$150K - $500K', timeline: '4-9 months', desc: 'Multiple departments, integrations' },
              { title: 'Enterprise Implementation', range: '$500K - $2M+', timeline: '9-18 months', desc: 'Complex workflows, multi-location, custom development' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="p-6 rounded-lg border border-border/50">
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-2xl font-bold text-primary mb-2">{item.range}</p>
                  <p className="text-sm text-foreground/70 mb-3">{item.timeline}</p>
                  <p className="text-xs text-foreground/60">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12">What Affects ERP Implementation Cost?</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'System Selection', desc: 'Odoo, NetSuite, SAP, or custom — each has different licensing and implementation costs.' },
              { title: 'Business Complexity', desc: 'Number of modules, departments, locations, and custom workflows drives implementation scope.' },
              { title: 'Integration Scope', desc: <><Link href="/services/api-integration-services" className="text-primary hover:underline">Connecting to existing systems</Link> (CRM, accounting, portals) adds development and testing effort.</> },
              { title: 'Data Migration', desc: 'Volume and quality of historical data, legacy system complexity, and data cleanup requirements.' },
              { title: 'Team & Training', desc: 'Consulting, development hours, project management, and end-user training costs.' },
              { title: 'Go-Live Support', desc: 'Stabilization period, UAT support, and post-launch optimization and fine-tuning.' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 40}>
                <div className="flex gap-3">
                  <BarChart3 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 border-t border-border/30">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-8">Related Services, Solutions & Resources</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/erp-implementation-services" className="text-primary hover:underline">ERP Implementation Services</Link></h3>
                <p className="text-sm text-foreground/70">End-to-end ERP implementation including configuration, data migration, and go-live support.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/erp-consulting-services" className="text-primary hover:underline">ERP Consulting Services</Link></h3>
                <p className="text-sm text-foreground/70">System selection, readiness assessment, and implementation strategy for ERP projects.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/services/odoo-integration-services" className="text-primary hover:underline">Odoo Integration Services</Link></h3>
                <p className="text-sm text-foreground/70">Connect Odoo ERP to your existing business tools, portals, and third-party systems.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/operations-management-system" className="text-primary hover:underline">Operations Management System</Link></h3>
                <p className="text-sm text-foreground/70">Custom operations platform as a lighter alternative or complement to full ERP implementation.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/erp-system-implementation" className="text-primary hover:underline">ERP System Implementation</Link></h3>
                <p className="text-sm text-foreground/70">Structured implementation solution designed for mid-market businesses.</p>
              </div>
              <div className="p-6 rounded-lg border border-border/50 bg-card/30">
                <h3 className="font-semibold text-foreground mb-2"><Link href="/comparisons/odoo-vs-netsuite" className="text-primary hover:underline">Odoo vs. NetSuite</Link></h3>
                <p className="text-sm text-foreground/70">Compare the two most popular mid-market ERP platforms side by side.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 px-6 text-center border-t border-border/50">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-4">Need Help Planning Your ERP Project?</h2>
            <p className="text-foreground/70 mb-4">Get a free assessment to understand your ERP needs and budget.</p>
            <p className="text-sm text-foreground/60 mb-8">
              Syntecho is a <Link href="/" className="text-primary hover:underline">custom software development company</Link> with expertise in ERP selection, implementation, integration, and building custom alternatives when ERP isn't the right fit.
            </p>
            <Link href="/qualify" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90">
              Get Free ERP Assessment <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
