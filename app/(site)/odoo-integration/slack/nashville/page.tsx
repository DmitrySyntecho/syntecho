import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSlackCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/slack/nashville',
  },
  title: 'Odoo Slack Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and sync y Serving Nashville, Tennessee.',
  keywords: 'odoo slack integration in nashville, odoo slack integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo Slack Integration in Nashville | Syntecho', '/odoo-integration/slack/nashville'),
    title: 'Odoo Slack Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with Slack. Syntecho provides custom Odoo Slack integration services to automate your workflows and sync y Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/slack/nashville',
  },
}

export default function OdooIntegrationSlackNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSlackCityPages.nashville} />
    </main>
  )
}
