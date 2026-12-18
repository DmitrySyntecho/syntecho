import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationGoogleCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/google/orlando',
  },
  title: 'Odoo Google Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows and sync you Serving Orlando, Florida.',
  keywords: 'odoo google integration in orlando, odoo google integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo Google Integration in Orlando | Syntecho', '/odoo-integration/google/orlando'),
    title: 'Odoo Google Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with Google. Syntecho provides custom Odoo Google integration services to automate your workflows and sync you Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/google/orlando',
  },
}

export default function OdooIntegrationGoogleOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationGoogleCityPages.orlando} />
    </main>
  )
}
