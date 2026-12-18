import type { Metadata } from 'next'
import { CheckCircle2, Package, Truck, Barcode, BarChart3, RefreshCw } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/inventory-management-software',
  },
  title: 'Inventory Management Software Development | Syntecho',
  description: 'Syntecho builds custom inventory management software to streamline stock control, reduce waste, and optimize your supply chain.',
  keywords: 'inventory management software, inventory tracking, warehouse management, stock management, fulfillment',
  openGraph: {
    images: ogImage('Inventory Management Software Development | Syntecho', '/inventory-management-software'),
    title: 'Inventory Management Software Development | Syntecho',
    description: 'Syntecho builds custom inventory management software to streamline stock control, reduce waste, and optimize your supply chain.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Package,
    title: 'Inventory Tracking',
    description: 'We build real-time tracking systems that give you a single, accurate view of stock levels across every warehouse, store, and fulfillment center at all times.',
  },
  {
    icon: Barcode,
    title: 'SKU Management',
    description: 'Our platforms handle complex product catalogs with variant support, barcode and RFID scanning, and bulk-edit tools to keep your SKU data clean and consistent.',
  },
  {
    icon: Truck,
    title: 'Fulfillment Automation',
    description: 'We automate pick-pack-ship workflows with rules-based routing, carrier integrations, and shipping label generation to accelerate order fulfillment and reduce errors.',
  },
  {
    icon: RefreshCw,
    title: 'Reorder Automation',
    description: 'Our demand-driven reorder engines trigger purchase orders automatically when stock hits configurable thresholds, preventing stockouts without overstocking.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'We deliver dashboards that surface sell-through rates, carrying costs, and demand forecasts so you can make data-backed decisions about purchasing and pricing.',
  },
  {
    icon: CheckCircle2,
    title: 'Integration',
    description: 'We connect your inventory system to Shopify, Amazon, ERPs, and accounting platforms, eliminating data silos and ensuring every channel stays in sync.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Bespoke software solutions designed around your operations, from supply chain tooling to customer portals and internal business applications.',
    href: '/custom-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Advanced analytics and reporting platforms that transform your inventory and sales data into actionable forecasts and business intelligence.',
    href: '/data-analytics/',
  },
  {
    title: 'ERP Software Development',
    description: 'End-to-end ERP systems that unify inventory, procurement, finance, and operations into a single platform for complete business visibility.',
    href: '/erp-software-development/',
  },
]

export default function InventorySoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Inventory Management Software for Real-Time Stock Control & Automation"
        description="Syntecho builds inventory management systems for retail and warehouses. From real-time tracking to fulfillment automation, we deliver supply chain software."
        bullets={[
          'Real-time stock tracking across all locations and warehouses',
          'Automated reorder triggers and purchase order generation',
          'Barcode and RFID scanning for fast, accurate operations',
          'Integration with Shopify, Amazon, and ERP systems',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="data"
      />

      <Section id="services" tone="white" kicker="Services" title="Inventory Software Development">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Our Inventory Software Services" scene="inventory">
        <CheckList
          cols={1}
          items={[
            'Real-time inventory visibility',
            'Multi-warehouse support',
            'Barcode and RFID integration',
            'Automated reordering and forecasting',
            'Inventory optimization',
            'Integration with sales and ecommerce',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Build Your Inventory Platform?"
        text="Let's develop an inventory system that optimizes stock levels and fulfillment."
        action={<CtaLink href="/contact">Start Your Platform</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
