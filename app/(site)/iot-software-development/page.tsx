import type { Metadata } from 'next'
import { CheckCircle2, Zap, Home, Wifi, Building2, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/iot-software-development',
  },
  title: 'IoT Software Development Company | Syntecho',
  description: 'Syntecho delivers custom IoT solutions, connected device platforms, and smart system integrations for enterprise businesses.',
  keywords: 'IoT software development, Internet of Things, IoT applications, connected devices, IoT platforms',
  openGraph: {
    title: 'IoT Software Development Company | Syntecho',
    description: 'Syntecho delivers custom IoT solutions, connected device platforms, and smart system integrations for enterprise businesses.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Zap,
    title: 'IoT Platform Development',
    description: 'We design and build scalable IoT platforms that unify device management, data ingestion, and cloud connectivity in a single system.',
  },
  {
    icon: Wifi,
    title: 'Device Connectivity',
    description: 'We integrate hardware sensors and edge devices using MQTT, CoAP, and REST protocols to ensure reliable, low-latency communication.',
  },
  {
    icon: Building2,
    title: 'Smart Infrastructure',
    description: 'We deliver IoT solutions for industrial and commercial facilities, enabling automated monitoring and control of critical infrastructure assets.',
  },
  {
    icon: Home,
    title: 'Smart Home/Building',
    description: 'We build connected home and building automation systems that let users control lighting, climate, security, and energy from a single interface.',
  },
  {
    icon: TrendingUp,
    title: 'IoT Analytics',
    description: 'We transform raw sensor streams into actionable dashboards, predictive maintenance alerts, and operational insights using real-time data pipelines.',
  },
  {
    icon: CheckCircle2,
    title: 'Security & Edge Computing',
    description: 'We harden IoT deployments with device authentication, encrypted communications, and edge processing to reduce exposure and latency.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'We build fully tailored software solutions from the ground up, designed to fit your exact business processes and technical requirements.',
    href: '/custom-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'We help organizations turn raw data into strategic insights through dashboards, reporting pipelines, and predictive analytics platforms.',
    href: '/data-analytics/',
  },
  {
    title: 'Cloud Migration',
    description: 'We migrate your applications and infrastructure to the cloud with minimal downtime, optimizing for performance, cost, and scalability.',
    href: '/cloud-migration/',
  },
]

export default function IoTSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="IoT Software Development Company for Connected Devices & Systems"
        description="Syntecho builds IoT platforms that connect devices and systems. From sensors to cloud analytics, we deliver scalable solutions for smart operations."
        bullets={['IoT device management and remote monitoring dashboards', 'Edge computing and real-time sensor data processing', 'MQTT, REST, and cloud platform integrations (AWS, Azure)', 'Predictive maintenance alerts and anomaly detection']}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              IoT Development Expertise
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
              Why Choose Our IoT Development Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'IoT platform and architecture expertise',
              'Device integration and management',
              'Real-time analytics and insights',
              'Scalable cloud infrastructure',
              'Security and data privacy',
              'End-to-end IoT solutions',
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
              Ready to Build Your IoT Solution?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's develop an IoT platform that connects your operations and drives insights.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your IoT Platform <ArrowRight className="h-5 w-5" />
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
