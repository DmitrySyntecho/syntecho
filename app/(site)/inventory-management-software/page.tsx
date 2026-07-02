import type { Metadata } from 'next'
import { CheckCircle2, Package, Truck, Barcode, BarChart3, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/inventory-management-software',
  },
  title: 'Inventory Management Software Development | Syntecho',
  description: 'Syntecho builds custom inventory management software to streamline stock control, reduce waste, and optimize your supply chain.',
  keywords: 'inventory management software, inventory tracking, warehouse management, stock management, fulfillment',
  openGraph: {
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

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Inventory Software Development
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
              Why Choose Our Inventory Software Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Real-time inventory visibility',
              'Multi-warehouse support',
              'Barcode and RFID integration',
              'Automated reordering and forecasting',
              'Inventory optimization',
              'Integration with sales and ecommerce',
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
              Ready to Build Your Inventory Platform?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's develop an inventory system that optimizes stock levels and fulfillment.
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
