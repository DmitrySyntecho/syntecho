import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationGoogleCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/google/nashville',
  },
  title: 'Odoo Google Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows and sync Serving Nashville, Tennessee.',
  keywords: 'odoo google integration in nashville, odoo google integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo Google Integration in Nashville | Syntecho', '/odoo-integration/google/nashville'),
    title: 'Odoo Google Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows and sync Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/google/nashville',
  },
}

export default function OdooIntegrationGoogleNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationGoogleCityPages.nashville} />
    </main>
  )
}
