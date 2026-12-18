import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegration3cxCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/3cx/orlando',
  },
  title: 'Odoo 3CX Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync your data Serving Orlando, Florida.',
  keywords: 'odoo 3cx integration in orlando, odoo 3cx integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo 3CX Integration in Orlando | Syntecho', '/odoo-integration/3cx/orlando'),
    title: 'Odoo 3CX Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync your data Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/3cx/orlando',
  },
}

export default function OdooIntegration3CxOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegration3cxCityPages.orlando} />
    </main>
  )
}
