import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegration3cxCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/3cx/tampa',
  },
  title: 'Odoo 3CX Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync your data. Serving Tampa, Florida.',
  keywords: 'odoo 3cx integration in tampa, odoo 3cx integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo 3CX Integration in Tampa | Syntecho', '/odoo-integration/3cx/tampa'),
    title: 'Odoo 3CX Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync your data. Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/3cx/tampa',
  },
}

export default function OdooIntegration3CxTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegration3cxCityPages.tampa} />
    </main>
  )
}
