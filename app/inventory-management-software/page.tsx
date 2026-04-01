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
  title: 'Inventory Software Management | Inventory Management Program | Syntecho',
  description: 'Syntecho builds custom inventory software management and inventory management programs for businesses seeking real-time stock control and automation.',
  keywords: 'inventory management software, inventory tracking, warehouse management, stock management, fulfillment',
  openGraph: {
    title: 'Inventory Management Software | Stock Tracking & Fulfillment | Syntecho',
    description: 'Enterprise inventory management for supply chain optimization.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Package,
    title: 'Inventory Tracking',
    description: 'Real-time stock level monitoring.',
  },
  {
    icon: Barcode,
    title: 'SKU Management',
    description: 'Advanced product and SKU management.',
  },
  {
    icon: Truck,
    title: 'Fulfillment Automation',
    description: 'Order picking, packing, and shipping.',
  },
  {
    icon: RefreshCw,
    title: 'Reorder Automation',
    description: 'Automatic reordering based on thresholds.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Inventory forecasting and optimization.',
  },
  {
    icon: CheckCircle2,
    title: 'Integration',
    description: 'Connect with ERP and ecommerce.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Build specialized inventory features.',
    href: '/custom-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Inventory analytics and forecasting.',
    href: '/data-analytics/',
  },
  {
    title: 'ERP Software Development',
    description: 'Integrated enterprise systems.',
    href: '/erp-software-development/',
  },
]

export default function InventorySoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Inventory Software Management for Real-Time Stock Control & Automation"
        description="Syntecho builds inventory management systems for retail and warehouses. From real-time tracking to fulfillment automation, we deliver supply chain software."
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
