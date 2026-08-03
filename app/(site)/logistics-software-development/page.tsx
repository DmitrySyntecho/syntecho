import type { Metadata } from 'next'
import { CheckCircle2, Truck, MapPin, TrendingUp, BarChart3, Users } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development',
  },
  title: 'Logistics Software Development Company in USA | Syntecho',
  description: 'Transform your logistics operations with Syntecho, a premier software development company in the USA, specializing in tailored solutions for your business needs.',
  keywords: 'logistics software development, logistics software, supply chain software, fleet management, warehouse management, transportation software, logistics platform',
  openGraph: {
    title: 'Logistics Software Development Company in USA | Syntecho',
    description: 'Transform your logistics operations with Syntecho, a premier software development company in the USA, specializing in tailored solutions for your business needs.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Truck,
    title: 'Fleet Management Systems',
    description: 'Monitor and manage your entire vehicle fleet in real time — track maintenance schedules, driver behaviour, fuel consumption, and utilisation across every asset.',
  },
  {
    icon: MapPin,
    title: 'GPS Tracking & Optimization',
    description: 'Reduce fuel costs and delivery times with real-time GPS tracking, dynamic route optimization, and automated re-routing based on traffic and load conditions.',
  },
  {
    icon: BarChart3,
    title: 'Warehouse Management',
    description: 'Automate inbound receipts, bin locations, pick-and-pack workflows, and inventory counts using barcode and RFID scanning integrated with your WMS.',
  },
  {
    icon: Users,
    title: 'Last-Mile Delivery',
    description: 'Equip drivers with mobile dispatch apps featuring proof-of-delivery capture, customer notifications, electronic signatures, and live ETA updates.',
  },
  {
    icon: TrendingUp,
    title: 'Logistics Analytics',
    description: 'Visualize on-time delivery rates, carrier performance, cost-per-shipment, and demand forecasts through configurable analytics dashboards.',
  },
  {
    icon: CheckCircle2,
    title: 'Supply Chain Integration',
    description: 'Connect your TMS, WMS, ERP, and supplier portals through standardized EDI and API integrations to achieve end-to-end supply chain visibility.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Purpose-built logistics platforms engineered to your operational requirements, integration landscape, and scaling needs.',
    href: '/',
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile apps for drivers, dispatchers, and warehouse staff with offline support and real-time sync.',
    href: '/mobile-app-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Aggregate shipment, carrier, and warehouse data into dashboards that drive smarter routing, stocking, and cost decisions.',
    href: '/data-analytics/',
  },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/logistics-software-development/chicago' },
  { name: 'Cleveland', href: '/logistics-software-development/cleveland' },
  { name: 'Dallas', href: '/logistics-software-development/dallas' },
  { name: 'Houston', href: '/logistics-software-development/houston' },
  { name: 'New York', href: '/logistics-software-development/new-york' },
  { name: 'Nashville', href: '/logistics-software-development/nashville' },
  { name: 'Orlando', href: '/logistics-software-development/orlando' },
  { name: 'Raleigh', href: '/logistics-software-development/raleigh' },
  { name: 'Tampa', href: '/logistics-software-development/tampa' },
  { name: 'West Palm Beach', href: '/logistics-software-development/west-palm-beach' },
]

export default function LogisticsSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Logistics Software Development Company in United States"
        description="Syntecho builds logistics software that optimizes your supply chain. From fleet tracking to warehouse management, we deliver systems that reduce costs and improve efficiency."
        bullets={[
          'Real-time fleet tracking and route optimization',
          'Warehouse management with barcode and RFID scanning',
          'Automated dispatch, delivery scheduling, and proof of delivery',
          'Integration with TMS, WMS, and ERP systems',
        ]}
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
              Logistics Software Expertise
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
              Why Choose Syntecho for Logistics Software
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Supply chain and logistics expertise',
              'Real-time GPS and tracking technology',
              'Scalable systems for high-volume operations',
              'Integration with existing logistics systems',
              'Mobile-first design for drivers and dispatchers',
              'Advanced analytics and optimization',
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
              Ready to Optimize Your Supply Chain?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's build logistics software that reduces costs and improves operational efficiency.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Logistics Platform <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our logistics software development coverage across key U.S. markets"
      />
    </main>
  )
}
