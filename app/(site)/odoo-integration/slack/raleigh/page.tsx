import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSlackCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/slack/raleigh',
  },
  title: 'Odoo Slack Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and syn Serving Raleigh, North Carolina.',
  keywords: 'odoo slack integration in raleigh, odoo slack integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo Slack Integration in Raleigh | Syntecho', '/odoo-integration/slack/raleigh'),
    title: 'Odoo Slack Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and syn Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/slack/raleigh',
  },
}

export default function OdooIntegrationSlackRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSlackCityPages.raleigh} />
    </main>
  )
}
