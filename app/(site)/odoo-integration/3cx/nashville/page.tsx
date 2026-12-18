import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegration3cxCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/3cx/nashville',
  },
  title: 'Odoo 3CX Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync Serving Nashville, Tennessee.',
  keywords: 'odoo 3cx integration in nashville, odoo 3cx integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo 3CX Integration in Nashville | Syntecho', '/odoo-integration/3cx/nashville'),
    title: 'Odoo 3CX Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/3cx/nashville',
  },
}

export default function OdooIntegration3CxNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegration3cxCityPages.nashville} />
    </main>
  )
}
