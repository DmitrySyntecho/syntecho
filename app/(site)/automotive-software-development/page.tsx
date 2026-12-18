import type { Metadata } from 'next'
import { CheckCircle2, Zap, Cog, Smartphone, BarChart3, Shield } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/automotive-software-development',
  },
  title: 'Automotive Software Development Company | Syntecho',
  description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
  keywords: 'automotive software development, connected vehicles, fleet management, telematics, vehicle diagnostics',
  openGraph: {
    images: ogImage('Automotive Software Development Company | Syntecho', '/automotive-software-development'),
    title: 'Automotive Software Development Company | Syntecho',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Zap,
    title: 'Connected Vehicle Platforms',
    description: 'We build cloud-based vehicle connectivity platforms that aggregate telematics data, enable OTA updates, and support real-time remote monitoring.',
  },
  {
    icon: Smartphone,
    title: 'Fleet Management Software',
    description: 'We develop fleet management systems with GPS tracking, driver behavior monitoring, maintenance scheduling, and fuel cost optimization.',
  },
  {
    icon: Cog,
    title: 'Diagnostics & Telemetry',
    description: 'We create vehicle diagnostics tools that process OBD-II and CAN bus data to detect faults, predict failures, and streamline service workflows.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'We deliver operational dashboards and utilization reports that help automotive businesses reduce costs and optimize fleet and asset performance.',
  },
  {
    icon: Shield,
    title: 'Security Solutions',
    description: 'We implement cybersecurity measures for connected vehicles, including encrypted communications, intrusion detection, and secure firmware update pipelines.',
  },
  {
    icon: CheckCircle2,
    title: 'Mobile Apps',
    description: 'We develop companion mobile apps for drivers and fleet operators, providing real-time vehicle status, alerts, and remote control features on iOS and Android.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Mobile App Development',
    description: 'We build native and cross-platform mobile applications for drivers, technicians, and fleet managers that integrate with vehicle and backend systems.',
    href: '/mobile-app-development/',
  },
  {
    title: 'IoT Software Development',
    description: 'We connect sensors, embedded devices, and edge hardware to cloud platforms, enabling real-time monitoring across vehicles and industrial equipment.',
    href: '/iot-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'We build analytics platforms that turn vehicle telemetry and fleet data into actionable insights for operations, maintenance, and cost management.',
    href: '/data-analytics/',
  },
]

export default function AutomotiveSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Automotive Software Development Company for Connected Vehicles"
        description="Syntecho builds fleet management and connected vehicle platforms. From telematics to diagnostics, we deliver scalable automotive software solutions."
        bullets={['Dealer management systems and inventory tracking platforms', 'Fleet management with GPS tracking and maintenance scheduling', 'Connected car and telematics data integration', 'EV charging management and energy monitoring systems']}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      <Section id="services" tone="white" kicker="Services" title="Automotive Development Expertise">
        <FeatureGrid items={servicesOffered.map((service) => ({ title: service.title, description: service.description }))} />
      </Section>

      <Split tone="paper" kicker="Why Syntecho" title="Why Choose Our Automotive Software Services" scene="automotive">
        <CheckList
          cols={1}
          items={[
            'Connected vehicle and telematics expertise',
            'Real-time fleet tracking and management',
            'Vehicle diagnostics and health monitoring',
            'Scalable and reliable infrastructure',
            'Cybersecurity and data protection',
            'Regulatory compliance',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Build Your Automotive Solution?"
        text="Let's develop a connected vehicle or fleet management platform that transforms operations."
        action={<CtaLink href="/contact">Start Your Platform</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
