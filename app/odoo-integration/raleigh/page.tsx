import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/raleigh',
  },
  title: 'Odoo ERP Integration in Raleigh | Syntecho',
  description: 'Syntecho provides expert Odoo integration services to connect your Odoo ERP with third-party tools, platforms, and business sys Serving Raleigh, North Carolina.',
  keywords: 'odoo erp integration in raleigh, odoo erp integration in raleigh raleigh, software development raleigh',
  openGraph: {
    title: 'Odoo ERP Integration in Raleigh | Syntecho',
    description: 'Syntecho provides expert Odoo integration services to connect your Odoo ERP with third-party tools, platforms, and business sys Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/raleigh',
  },
}

export default function OdooIntegrationRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Odoo Integration Services for Connected Workflows in Raleigh</h1>
          <p className="text-xl text-foreground/70 mb-12">Syntecho provides expert Odoo integration services for businesses in Raleigh, North Carolina. We connect your Odoo ERP with the tools your team already uses to eliminate manual data entry and streamline operations.</p>

          <h2 className="text-3xl font-bold mb-8">Odoo Integrations Available in Raleigh</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                <Link href="/odoo-integration/shopify/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Shopify Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Shopify in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/quickbooks/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo QuickBooks Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with QuickBooks in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/hubspot/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo HubSpot Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with HubSpot in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/magento/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Magento Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Magento in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/woocommerce/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo WooCommerce Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with WooCommerce in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/sap/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo SAP Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with SAP in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/microsoft-365/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Microsoft 365 Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Microsoft 365 in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/google/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Google Workspace Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Google Workspace in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/slack/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Slack Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Slack in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/klaviyo/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Klaviyo Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Klaviyo in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/freshdesk/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo Freshdesk Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with Freshdesk in Raleigh</p>
                </Link>
                <Link href="/odoo-integration/3cx/raleigh" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Odoo 3CX Integration</h3>
                  <p className="text-sm text-foreground/60">Connect Odoo with 3CX in Raleigh</p>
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
