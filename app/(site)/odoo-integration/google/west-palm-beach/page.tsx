import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationGoogleCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/google/west-palm-beach',
  },
  title: 'Odoo Google Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows Serving West Palm Beach, Florida.',
  keywords: 'odoo google integration in west palm beach, odoo google integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo Google Integration in West Palm Beach | Syntecho', '/odoo-integration/google/west-palm-beach'),
    title: 'Odoo Google Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/google/west-palm-beach',
  },
}

export default function OdooIntegrationGoogleWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationGoogleCityPages['west-palm-beach']} />
    </main>
  )
}
