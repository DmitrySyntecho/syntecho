import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationGoogleCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/google/raleigh',
  },
  title: 'Odoo Google Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows and s Serving Raleigh, North Carolina.',
  keywords: 'odoo google integration in raleigh, odoo google integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo Google Integration in Raleigh | Syntecho', '/odoo-integration/google/raleigh'),
    title: 'Odoo Google Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows and s Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/google/raleigh',
  },
}

export default function OdooIntegrationGoogleRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationGoogleCityPages.raleigh} />
    </main>
  )
}
