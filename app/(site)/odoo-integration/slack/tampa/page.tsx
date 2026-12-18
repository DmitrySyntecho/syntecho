import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSlackCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/slack/tampa',
  },
  title: 'Odoo Slack Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and sync your da Serving Tampa, Florida.',
  keywords: 'odoo slack integration in tampa, odoo slack integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo Slack Integration in Tampa | Syntecho', '/odoo-integration/slack/tampa'),
    title: 'Odoo Slack Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and sync your da Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/slack/tampa',
  },
}

export default function OdooIntegrationSlackTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSlackCityPages.tampa} />
    </main>
  )
}
