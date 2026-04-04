import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/woocommerce/raleigh',
  },
  title: 'Odoo WooCommerce Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workf Serving Raleigh, North Carolina.',
  keywords: 'odoo woocommerce integration in raleigh, odoo woocommerce integration in raleigh raleigh, software development raleigh',
  openGraph: {
    title: 'Odoo WooCommerce Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workf Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/woocommerce/raleigh',
  },
}

export default function OdooIntegrationWoocommerceRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Odoo WooCommerce Integration Services for Automated Workflows in Raleigh</h1>
          <p className="text-xl text-foreground/70 mb-8">Syntecho connects Odoo with WooCommerce for businesses in Raleigh, North Carolina. Our integration specialists eliminate manual data entry, sync records in real time, and automate your most repetitive workflows.</p>

          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Odoo + WooCommerce Integration in Raleigh</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Whether you need to sync customers, orders, invoices, or inventory between Odoo and WooCommerce, Syntecho builds reliable, real-time integrations that keep your systems aligned. We work with businesses across Raleigh and Research Triangle to deliver integrations that actually work — no more spreadsheet exports or copy-paste between systems.</p>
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
