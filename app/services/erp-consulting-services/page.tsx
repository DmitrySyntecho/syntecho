import Link from 'next/link'
import type { Metadata } from 'next'
import { TrendingUp, CheckCircle2, AlertCircle, BarChart3, Clock, Workflow, FileText, ArrowRight, Database, Layers } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { HeroWithAnimation } from '@/components/hero-with-animation'

export const metadata: Metadata = {
  alternates: {
    canonical: '/services/erp-consulting-services',
  },
  title: 'ERP Consulting Services | Syntecho',
  description: 'ERP consulting for Odoo, NetSuite, SAP and custom ERP systems — helping businesses select, implement, integrate, and optimize their ERP platform.',
  keywords: 'erp consulting, erp consulting services, erp implementation consulting, enterprise resource planning consulting, odoo consulting, netsuite consulting',
  openGraph: {
    title: 'ERP Consulting Services for Enterprise Systems | Syntecho',
    description: 'Strategic ERP consulting for system selection, implementation, integration, and optimization.',
    type: 'website',
  },
}

export default function ERPConsulting() {
  return (
    <>
      <HeroWithAnimation
        title="ERP Consulting Services for Odoo, NetSuite, SAP & Custom Platforms"
        description="Strategic ERP consulting for system selection, implementation, integration, and optimization. We help businesses get more from their ERP platform and build systems that scale."
        bullets={[
          'ERP platform selection and implementation roadmap planning',
          'Odoo, NetSuite, SAP, and custom ERP implementation',
          'Integration with CRM, billing, and third-party business tools',
          'Ongoing optimization, upgrades, and post-launch support',
        ]}
        primaryCTA={{ text: 'Start Your ERP Project', href: '/contact' }}
        animationType="erp"
      />
      <main>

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
    </>
  )
}
