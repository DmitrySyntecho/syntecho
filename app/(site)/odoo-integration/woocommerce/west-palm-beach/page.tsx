import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/woocommerce/west-palm-beach',
  },
  title: 'Odoo WooCommerce Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your work Serving West Palm Beach, Florida.',
  keywords: 'odoo woocommerce integration in west palm beach, odoo woocommerce integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    title: 'Odoo WooCommerce Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your work Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/woocommerce/west-palm-beach',
  },
}

export default function OdooIntegrationWoocommerceWestPalmBeachPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Odoo WooCommerce Integration Services for Automated Workflows in West Palm Beach</h1>
          <p className="text-xl text-foreground/70 mb-8">Syntecho connects Odoo with WooCommerce for businesses in West Palm Beach, Florida. Our integration specialists eliminate manual data entry, sync records in real time, and automate your most repetitive workflows.</p>

          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Odoo + WooCommerce Integration in West Palm Beach</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Whether you need to sync customers, orders, invoices, or inventory between Odoo and WooCommerce, Syntecho builds reliable, real-time integrations that keep your systems aligned. We work with businesses across West Palm Beach and South Florida to deliver integrations that actually work — no more spreadsheet exports or copy-paste between systems.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">What We Integrate</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>Customer and contact records bidirectional sync</li>
                <li>Order and invoice synchronization</li>
                <li>Product catalog and inventory updates</li>
                <li>Real-time webhook and API event handling</li>
                <li>Custom field mappings and data transformation</li>
              </ul>
            </section>
          </div>

          <div className="flex gap-4 mt-8">
            <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/odoo-integration/woocommerce" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View Odoo WooCommerce Integration
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
