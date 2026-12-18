import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegration3cxCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/3cx/raleigh',
  },
  title: 'Odoo 3CX Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync yo Serving Raleigh, North Carolina.',
  keywords: 'odoo 3cx integration in raleigh, odoo 3cx integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo 3CX Integration in Raleigh | Syntecho', '/odoo-integration/3cx/raleigh'),
    title: 'Odoo 3CX Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync yo Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/3cx/raleigh',
  },
}

export default function OdooIntegration3CxRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegration3cxCityPages.raleigh} />
    </main>
  )
}
