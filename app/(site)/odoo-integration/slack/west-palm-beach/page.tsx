import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSlackCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/slack/west-palm-beach',
  },
  title: 'Odoo Slack Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and sy Serving West Palm Beach, Florida.',
  keywords: 'odoo slack integration in west palm beach, odoo slack integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo Slack Integration in West Palm Beach | Syntecho', '/odoo-integration/slack/west-palm-beach'),
    title: 'Odoo Slack Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and sy Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/slack/west-palm-beach',
  },
}

export default function OdooIntegrationSlackWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSlackCityPages['west-palm-beach']} />
    </main>
  )
}
