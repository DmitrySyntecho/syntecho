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
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboards',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
  },
  {
    icon: TrendingUp,
    title: 'Predictive Analytics',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
  },
  {
    icon: Brain,
    title: 'Advanced Analytics',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
  },
  {
    icon: Zap,
    title: 'Data Visualization',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
  },
  {
    icon: CheckCircle2,
    title: 'BI Integration',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
    href: '/custom-software-development/',
  },
  {
    title: 'AI Software Development',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
    href: '/ai-software-development/',
  },
  {
    title: 'ERP Software Development',
    description: 'Syntecho offers advanced data analytics services, BI dashboards, and predictive insights to drive smarter business decisions.',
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
