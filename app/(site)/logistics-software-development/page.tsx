import type { Metadata } from 'next'
import { CheckCircle2, Truck, MapPin, TrendingUp, BarChart3, Users } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development',
  },
  title: 'Logistics Software Development Company in USA | Syntecho',
  description: 'Transform your logistics operations with Syntecho, a premier software development company in the USA, specializing in tailored solutions for your business needs.',
  keywords: 'logistics software development, logistics software, supply chain software, fleet management, warehouse management, transportation software, logistics platform',
  openGraph: {
    images: ogImage('Logistics Software Development Company in USA | Syntecho', '/logistics-software-development'),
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

      <Section id="services" tone="white" kicker="Services" title="Logistics Software Expertise">
        <FeatureGrid items={servicesOffered.map((service) => ({ title: service.title, description: service.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Syntecho for Logistics Software" scene="logistics">
        <CheckList
          cols={1}
          items={[
            'Supply chain and logistics expertise',
            'Real-time GPS and tracking technology',
            'Scalable systems for high-volume operations',
            'Integration with existing logistics systems',
            'Mobile-first design for drivers and dispatchers',
            'Advanced analytics and optimization',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Optimize Your Supply Chain?"
        text={<>Let's build logistics software that reduces costs and improves operational efficiency.</>}
        action={<CtaLink href="/contact">Start Your Logistics Platform</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our logistics software development coverage across key U.S. markets"
      />
    </main>
  )
}
