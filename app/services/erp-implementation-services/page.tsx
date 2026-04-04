import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, Database, Cog, BarChart3, Users, Zap, ArrowRight, Layers, FileText, HeartHandshake } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { HeroWithAnimation } from '@/components/hero-with-animation'

export const metadata: Metadata = {
  alternates: {
    canonical: '/services/erp-implementation-services',
  },
  title: 'ERP Implementation Services | Syntecho',
  description: 'End-to-end ERP implementation services for Odoo, NetSuite, SAP, and custom ERP platforms. We handle planning, configuration, data migration, training, and go-live support.',
  keywords: 'erp implementation, erp implementation services, enterprise resource planning implementation, erp deployment, odoo implementation, netsuite implementation',
  openGraph: {
    title: 'ERP Implementation Services | Syntecho',
    description: 'End-to-end ERP implementation for Odoo, NetSuite, SAP, and custom platforms.',
    type: 'website',
  },
}

const phases = [
  {
    step: '01',
    icon: FileText,
    title: 'Discovery & Planning',
    description: 'We audit your current processes, define requirements, map data flows, and design the implementation roadmap. No surprises — just a clear plan before a single line of code is written.',
  },
  {
    step: '02',
    icon: Cog,
    title: 'Configuration & Customization',
    description: 'We configure your ERP platform to match your workflows, build custom modules where needed, and set up integrations with existing tools in your stack.',
  },
  {
    step: '03',
    icon: Database,
    title: 'Data Migration',
    description: 'We extract, clean, transform, and load your historical data from legacy systems. Validation checks ensure data integrity before anything goes live.',
  },
  {
    step: '04',
    icon: Users,
    title: 'Training & Change Management',
    description: 'We train your team on the new system and provide documentation, so adoption is smooth and your staff feels confident on day one.',
  },
  {
    step: '05',
    icon: Zap,
    title: 'Go-Live & Stabilization',
    description: 'We manage the cutover with a staged rollout plan, monitor performance in real time, and resolve issues immediately during the critical go-live period.',
  },
  {
    step: '06',
    icon: HeartHandshake,
    title: 'Post-Launch Support',
    description: 'We provide managed support, performance tuning, and ongoing optimization after launch. SLA-backed response times keep your ERP running smoothly.',
  },
]

const platforms = [
  { name: 'Odoo', description: 'Open-source ERP with flexible customization for SMBs and mid-market companies.' },
  { name: 'NetSuite', description: 'Cloud ERP for growing mid-market and enterprise businesses.' },
  { name: 'SAP', description: 'Enterprise-grade ERP for complex, large-scale business operations.' },
  { name: 'Custom ERP', description: 'Bespoke systems built from scratch when off-the-shelf platforms don\'t fit.' },
]

const benefits = [
  'Unified operations with a single source of truth across all departments',
  'Automated workflows that eliminate manual data entry and handoffs',
  'Real-time visibility into inventory, finance, and business performance',
  'Scalable foundation that supports company growth without replacement',
  'Reduced operational costs through process automation and efficiency',
  'Full code and data ownership — no vendor dependency or lock-in',
]

const faqs = [
  {
    question: 'How long does an ERP implementation take?',
    answer: 'Timeline depends on complexity. A focused Odoo implementation for a 20–50 person company typically takes 3–5 months. Mid-market implementations with multiple integrations and data migration usually take 5–9 months. We provide a detailed timeline during discovery after mapping your requirements.',
  },
  {
    question: 'What data do you migrate during ERP implementation?',
    answer: 'We migrate the data that matters for operations: customers, vendors, products, inventory, open transactions, historical orders, and financial records. We define the migration scope during discovery and validate all data before go-live.',
  },
  {
    question: 'What ERP platforms do you implement?',
    answer: 'Our primary platforms are Odoo and NetSuite, where we have deep implementation expertise. We also work with SAP and custom-built ERP systems. During discovery, we help you evaluate whether your current platform is right or if a migration makes sense.',
  },
  {
    question: 'Will our team need training?',
    answer: 'Yes, and we include training in every implementation. We design role-based training sessions, create documentation for your specific workflows, and provide a hypercare period after go-live so your team feels confident using the system.',
  },
  {
    question: 'What happens if something breaks after go-live?',
    answer: 'We include a stabilization period after every go-live with heightened support coverage. After stabilization, we offer managed support plans with SLA-backed response times. You\'re never left to figure it out alone.',
  },
]

export default function ERPImplementationServices() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'ERP Implementation Services',
          description: 'End-to-end ERP implementation services to deploy, integrate, and scale business management systems.',
          provider: { '@type': 'Organization', name: 'Syntecho' },
        })}
      </script>

      <HeroWithAnimation
        title="ERP Implementation Services for Business-Ready Systems"
        description="Syntecho delivers end-to-end ERP implementation for Odoo, NetSuite, SAP, and custom platforms — from discovery and data migration through go-live and ongoing support."
        bullets={[
          'Full Odoo and NetSuite implementation with custom configuration',
          'Data migration from legacy systems with zero data loss',
          'Staff training and change management included in every project',
          'Post-launch support with SLA-backed response times',
        ]}
        primaryCTA={{ text: 'Start Your ERP Project', href: '/contact' }}
        animationType="erp"
      />

      {/* Implementation Phases */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Process</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              How We Implement Your ERP
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              A structured six-phase approach that eliminates guesswork and keeps your project on time, on budget, and on scope.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {phases.map((phase, idx) => {
              const Icon = phase.icon
              return (
                <FadeIn key={phase.title} delay={idx * 60}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/30 transition-all">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-bold text-primary/60">{phase.step}</span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-bold text-foreground mb-2">{phase.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{phase.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Platforms</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">ERP Platforms We Implement</h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {platforms.map((p, idx) => (
              <FadeIn key={p.name} delay={idx * 60}>
                <div className="rounded-xl border border-border/50 bg-background/50 p-6 text-center">
                  <div className="text-xl font-bold text-primary mb-2">{p.name}</div>
                  <p className="text-sm text-muted-foreground">{p.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Outcomes</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">What a Successful ERP Implementation Delivers</h2>
          </FadeIn>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {benefits.map((b, idx) => (
              <FadeIn key={b} delay={idx * 50}>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{b}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Frequently Asked Questions</h2>
          </FadeIn>
          <div className="mt-12 space-y-4">
            {faqs.map((faq, idx) => (
              <FadeIn key={faq.question} delay={idx * 50}>
                <details className="group rounded-xl border border-border/50 bg-background/50 p-6 cursor-pointer hover:border-primary/30 transition-colors">
                  <summary className="flex items-center justify-between font-semibold text-foreground">
                    {faq.question}
                    <span className="ml-4 shrink-0 transition-transform group-open:rotate-180">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Related Services</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">More ERP & Integration Services</h2>
          </FadeIn>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'ERP Consulting Services', href: '/services/erp-consulting-services' },
              { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
              { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
              { title: 'ERP Software Development', href: '/erp-software-development' },
              { title: 'API Integration Services', href: '/services/api-integration-services' },
              { title: 'Custom Software Development', href: '/services/custom-software-development-services' },
            ].map((s, idx) => (
              <FadeIn key={s.title} delay={idx * 40}>
                <Link href={s.href} className="group flex items-center justify-between rounded-xl border border-border/50 bg-background/50 p-5 hover:border-primary/50 hover:bg-primary/5 transition-all">
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors">{s.title}</span>
                  <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to Implement Your ERP?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Every implementation starts with a free discovery session. We&apos;ll scope the project, identify risks, and give you a clear timeline and cost estimate.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Start Your ERP Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/services/erp-consulting-services"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Explore ERP Consulting
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
