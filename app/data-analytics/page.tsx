import type { Metadata } from 'next'
import { CheckCircle2, BarChart3, TrendingUp, Brain, Database, Zap } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics',
  },
  title: 'Data Analytics Services Company | Syntecho',
  description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
  keywords: 'data analytics companies, data analytics services, data analytics consulting, business analytics, business intelligence, big data analytics',
  openGraph: {
    title: 'Data Analytics Services Company | Syntecho',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Database,
    title: 'Data Warehousing',
    description: 'We design and build centralized data warehouses that consolidate data from disparate sources into a single, query-optimized repository. ETL pipelines keep your warehouse current and audit-ready.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboards',
    description: 'Interactive dashboards surface live KPIs, trend lines, and drill-down reports tailored to each team. Built on tools like Tableau, Power BI, or Looker, they give every stakeholder instant visibility.',
  },
  {
    icon: TrendingUp,
    title: 'Predictive Analytics',
    description: 'Statistical and machine-learning models trained on your historical data forecast demand, churn, revenue, and risk before they materialize. Outputs are delivered as actionable scores and alerts.',
  },
  {
    icon: Brain,
    title: 'Advanced Analytics',
    description: 'Beyond standard reporting, we apply clustering, anomaly detection, and causal inference to uncover hidden patterns and root causes in complex datasets.',
  },
  {
    icon: Zap,
    title: 'Data Visualization',
    description: 'Raw numbers become compelling charts, heatmaps, and interactive stories that communicate findings to both technical and executive audiences without ambiguity.',
  },
  {
    icon: CheckCircle2,
    title: 'BI Integration',
    description: 'We connect your existing BI tools to CRMs, ERPs, data lakes, and third-party APIs so your reports always reflect a complete, real-time picture of the business.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Bespoke applications built around your exact workflows, integrations, and scale requirements — from MVP to enterprise-grade systems.',
    href: '/custom-software-development/',
  },
  {
    title: 'AI Software Development',
    description: 'Custom AI models, NLP pipelines, and intelligent automation embedded directly into your products and internal tools.',
    href: '/ai-software-development/',
  },
  {
    title: 'ERP Software Development',
    description: 'Tailored ERP platforms that unify finance, operations, and supply chain data into one governed system of record.',
    href: '/erp-software-development/',
  },
]

export default function DataAnalyticsPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Data Analytics Company Turning Data into Business Intelligence"
        description="Syntecho builds custom data analytics platforms that transform raw data into actionable insights. From data warehouses to dashboards, we deliver analytics that drive decisions."
        bullets={[
          'Real-time dashboards with live business metrics',
          'Predictive analytics to forecast trends and demand',
          'Custom KPI reporting for every department',
          'Data warehouse setup and ETL pipeline management',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="data"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Data Analytics Expertise
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service, idx) => {
              const Icon = service.icon
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance">
              Why Choose Our Data Analytics Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Data science and analytics expertise',
              'Custom solutions for your business',
              'Scalable data infrastructure',
              'Real-time analytics and dashboards',
              'Predictive modeling capabilities',
              'Actionable insights, not just data',
            ].map((benefit, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-lg text-foreground">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Ready to Turn Data Into Insights?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how data analytics can drive better decisions and competitive advantage.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Analytics Journey <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
