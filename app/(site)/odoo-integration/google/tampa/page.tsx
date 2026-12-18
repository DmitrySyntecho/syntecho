import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationGoogleCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/google/tampa',
  },
  title: 'Odoo Google Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows and sync Serving Tampa, Florida.',
  keywords: 'odoo google integration in tampa, odoo google integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo Google Integration in Tampa | Syntecho', '/odoo-integration/google/tampa'),
    title: 'Odoo Google Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows and sync Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/google/tampa',
  },
}

export default function OdooIntegrationGoogleTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationGoogleCityPages.tampa} />
    </main>
  )
}
