import type { Metadata } from 'next'
import { CheckCircle2, Zap, AlertTriangle, BarChart3, Gauge, Lock } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/energy-software-development',
  },
  title: 'Energy Software Development Company | Syntecho',
  description: 'Syntecho builds custom energy management software development solutions for utilities, oil & gas, and renewable energy companies.',
  keywords: 'energy management software, smart grid, renewable energy, power management, demand forecasting',
  openGraph: {
    title: 'Custom Energy Management Software Development | Syntecho',
    description: 'Syntecho builds custom energy management software development solutions for utilities, oil & gas, and renewable energy companies.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Zap,
    title: 'Smart Grid Systems',
    description: 'We develop SCADA-integrated smart grid platforms that provide real-time visibility and control across distributed energy assets. Our solutions handle advanced metering infrastructure, demand response, and grid balancing at scale.',
  },
  {
    icon: Gauge,
    title: 'Demand Forecasting',
    description: 'Our machine learning-driven forecasting tools predict energy consumption and generation with high accuracy across time horizons. Utilities and grid operators use these insights to optimize dispatch and reduce balancing costs.',
  },
  {
    icon: AlertTriangle,
    title: 'Monitoring & Alerts',
    description: 'We build real-time monitoring dashboards that track equipment health, outages, and anomalies across generation and distribution assets. Configurable alerting rules ensure operators respond to critical events before they escalate.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Our analytics platforms consolidate operational and financial energy data into interactive reports and KPI dashboards. Custom data pipelines make regulatory reporting, efficiency audits, and executive reviews faster and more accurate.',
  },
  {
    icon: Lock,
    title: 'Cybersecurity',
    description: 'We implement defense-in-depth security architectures for critical energy infrastructure, including OT/IT network segmentation and threat detection. Our hardened systems meet NERC CIP and IEC 62443 compliance requirements.',
  },
  {
    icon: CheckCircle2,
    title: 'Integration',
    description: 'We connect energy management platforms with existing ERP, billing, GIS, and field service systems through robust API and middleware layers. Seamless data exchange across disparate tools eliminates silos and manual reconciliation.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IoT Software Development',
    description: 'Connect and manage fleets of energy sensors, meters, and edge devices with scalable IoT platforms built for industrial reliability.',
    href: '/iot-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Turn high-volume energy telemetry into actionable intelligence with real-time dashboards, predictive models, and automated reporting.',
    href: '/data-analytics/',
  },
  {
    title: 'Cloud Migration',
    description: 'Modernize on-premise energy management systems by migrating them to secure, scalable cloud infrastructure with minimal operational disruption.',
    href: '/cloud-migration/',
  },
]

export default function EnergySoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Energy Management Software for Smart Grids"
        description="Syntecho builds energy management platforms for utilities and power companies. From smart grids to demand forecasting, we deliver software that optimizes power operations."
        bullets={['Smart grid management and energy monitoring dashboards', 'SCADA integration and industrial IoT data pipelines', 'Billing, metering, and customer portal solutions', 'Compliance tracking for energy regulatory standards']}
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
              Energy Software Development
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
              Why Choose Our Energy Software Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Smart grid and smart meter expertise',
              'Real-time monitoring and control',
              'Predictive analytics and forecasting',
              'Scalable infrastructure for millions of nodes',
              'Cybersecurity for critical infrastructure',
              'Regulatory compliance',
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
              Ready to Build Your Energy Platform?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's develop an energy management solution that optimizes operations and reduces costs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Platform <ArrowRight className="h-5 w-5" />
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
