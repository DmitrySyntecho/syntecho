import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Logistics & Supply Chain Software Development | Syntecho',
    description: 'Custom software development for logistics and supply chain companies. Route optimization, fleet management, shipment tracking, and operational automation.',
    url: '/industries/logistics-supply-chain',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Logistics & Supply Chain Software Development | Syntecho', '/industries/logistics-supply-chain'),
  },
  alternates: {
    canonical: '/industries/logistics-supply-chain',
  },
  title: 'Logistics & Supply Chain Software Development | Syntecho',
  description: 'Custom software development for logistics and supply chain companies. Route optimization, fleet management, shipment tracking, and operational automation.',
  keywords: 'logistics software, supply chain software, fleet management software, shipment tracking, route optimization, logistics automation',
}

export default function LogisticsSupplyChainPage() {
  return (
    <main>
      <PageHero
        kicker="Industry Solution"
        title="Logistics & Supply Chain Software Development"
        description="Custom software built for logistics and supply chain operations. Route optimization, fleet management, shipment tracking, and real-time visibility across your network."
        cta={{ label: 'Discuss Your Solution', href: '/qualify' }}
      />

      <Section tone="white" kicker="Features" title="Core Features for Logistics Software">
        <FeatureGrid
          cols={2}
          items={[
            { title: "Route Optimization", description: "Automated route planning, real-time updates, and driver optimization." },
            { title: "Fleet Management", description: "Vehicle tracking, maintenance scheduling, and performance analytics." },
            { title: "Shipment Tracking", description: "Real-time visibility into shipments from dispatch to delivery." },
            { title: "Inventory Integration", description: "Sync warehouse inventory with logistics and billing systems." },
          ]}
        />
      </Section>

      <CtaBand
        title="Ready to optimize your supply chain?"
        text="Let's build a custom solution that fits your logistics operations."
        action={<CtaLink href="/contact">Start a Conversation</CtaLink>}
      />
    </main>
  )
}
