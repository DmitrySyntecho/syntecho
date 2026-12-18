import type { Metadata } from 'next'
import { CheckCircle2, Zap, Home, Wifi, Building2, TrendingUp } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/iot-software-development',
  },
  title: 'IoT Software Development Company | Syntecho',
  description: 'Syntecho delivers custom IoT solutions, connected device platforms, and smart system integrations for enterprise businesses.',
  keywords: 'IoT software development, Internet of Things, IoT applications, connected devices, IoT platforms',
  openGraph: {
    images: ogImage('IoT Software Development Company | Syntecho', '/iot-software-development'),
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

      <Section id="services" tone="white" kicker="Services" title="IoT Development Expertise">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Our IoT Development Services" scene="iot">
        <CheckList
          cols={1}
          items={[
            'IoT platform and architecture expertise',
            'Device integration and management',
            'Real-time analytics and insights',
            'Scalable cloud infrastructure',
            'Security and data privacy',
            'End-to-end IoT solutions',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Build Your IoT Solution?"
        text="Let's develop an IoT platform that connects your operations and drives insights."
        action={<CtaLink href="/contact">Start Your IoT Platform</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
