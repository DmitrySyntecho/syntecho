import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSlackCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/slack/orlando',
  },
  title: 'Odoo Slack Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and sync Serving Orlando, Florida.',
  keywords: 'odoo slack integration in orlando, odoo slack integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo Slack Integration in Orlando | Syntecho', '/odoo-integration/slack/orlando'),
    title: 'Odoo Slack Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and sync Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/slack/orlando',
  },
}

export default function OdooIntegrationSlackOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSlackCityPages.orlando} />
    </main>
  )
}
