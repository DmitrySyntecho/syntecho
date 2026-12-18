import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpCityPages } from '@/lib/erp-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development/west-palm-beach',
  },
  title: 'ERP Software Development Services in West Palm Beach | Syntecho',
  description:
    "Transform your operations with Syntecho's custom ERP solutions in West Palm Beach, unifying business workflows to drive efficiency, visibility, and...",
  keywords:
    'erp software development company in west palm beach, erp software development company in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('ERP Software Development Company in West Palm Beach | Syntecho', '/erp-software-development/west-palm-beach'),
    title: 'ERP Software Development Company in West Palm Beach | Syntecho',
    description:
      'Syntecho is a leading ERP software development company offering custom ERP systems, business process automation, and enterpris Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/erp-software-development/west-palm-beach',
  },
}

export default function ErpSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <ERPSoftwareDevelopmentPage config={erpCityPages['west-palm-beach']} />
    </main>
  )
}
