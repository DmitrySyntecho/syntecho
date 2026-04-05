import type { Metadata } from 'next'
import { CheckCircle2, Cpu, Zap, Shield, Database, TrendingUp } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/embedded-software-development',
  },
  title: 'Embedded Software Development Company | Syntecho',
  description: 'Syntecho is a trusted embedded software development company offering firmware, RTOS, and embedded software development consulting services.',
  keywords: 'embedded software development, firmware development, RTOS, embedded systems, IoT software',
  openGraph: {
    title: 'Embedded Software Development Company | Syntecho',
    description: 'Syntecho is a trusted embedded software development company offering firmware, RTOS, and embedded software development consulting services.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'IoT Software Development', description: 'Cloud-connected IoT platforms that bridge your embedded devices to scalable backends, dashboards, and over-the-air update infrastructure.', href: '/iot-software-development/' },
  { title: 'Custom Software Development', description: 'Bespoke software solutions built from the ground up to your specifications, from architecture design through production deployment.', href: '/custom-software-development/' },
  { title: 'Data Analytics', description: 'Pipelines and dashboards that ingest telemetry from embedded and edge devices and surface actionable insights for engineering and operations teams.', href: '/data-analytics/' },
]

export default function EmbeddedSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Embedded Software Development Company for Firmware & IoT Systems"
        description="Syntecho develops low-level firmware, real-time operating systems, and embedded software for connected devices, microcontrollers, and IoT applications."
        bullets={['Firmware development for microcontrollers and SoC platforms', 'Real-time operating systems (RTOS) and bare-metal programming', 'Hardware-software integration and BSP development', 'Device communication protocols: UART, SPI, I2C, CAN']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
