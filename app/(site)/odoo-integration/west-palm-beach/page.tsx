import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/west-palm-beach',
  },
  title: 'Odoo Integration Services in West Palm Beach | Syntecho',
  description: 'Syntecho specializes in Odoo integration services in West Palm Beach, connecting your business systems for streamlined workflows and unified data management.',
  keywords: 'odoo erp integration in west palm beach, odoo erp integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    title: 'Odoo ERP Integration in West Palm Beach | Syntecho',
    description: 'Syntecho provides expert Odoo integration services to connect your Odoo ERP with third-party tools, platforms, and business sy Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/west-palm-beach',
  },
}

export default function OdooIntegrationWestPalmBeachPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Odoo Integration Services in West Palm Beach, FL for Connected Workflows</h1>
          <p className="text-xl text-foreground/70 mb-12">Syntecho provides expert Odoo integration services for businesses in West Palm Beach, Florida. We connect your Odoo ERP with the tools your team already uses to eliminate manual data entry and streamline operations.</p>

          <h2 className="text-3xl font-bold mb-8">Odoo Integrations Available in West Palm Beach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                <Link href="/odoo-integration/shopify/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Shopify Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Shopify in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/quickbooks/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo QuickBooks Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with QuickBooks in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/hubspot/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo HubSpot Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with HubSpot in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/magento/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Magento Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Magento in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/woocommerce/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo WooCommerce Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with WooCommerce in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/sap/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo SAP Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with SAP in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/microsoft-365/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Microsoft 365 Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Microsoft 365 in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/google/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Google Workspace Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Google Workspace in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/slack/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Slack Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Slack in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/klaviyo/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Klaviyo Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Klaviyo in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/freshdesk/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Freshdesk Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Freshdesk in West Palm Beach</p>
                </Link>
                <Link href="/odoo-integration/3cx/west-palm-beach" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo 3CX Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with 3CX in West Palm Beach</p>
                </Link>
          </div>

          <div className="flex gap-4 mt-8">
            <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/odoo-integration" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All Integrations
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
