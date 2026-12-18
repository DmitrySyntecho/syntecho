import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpCityPages } from '@/lib/erp-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development/raleigh',
  },
  title: 'ERP Software Development Services in Raleigh | Syntecho',
  description:
    "Transform your operations with Syntecho's custom ERP solutions in Raleigh, unifying business workflows to drive efficiency, visibility, and long-term growth.",
  keywords:
    'erp software development company in raleigh, erp software development company in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('ERP Software Development Company in Raleigh | Syntecho', '/erp-software-development/raleigh'),
    title: 'ERP Software Development Company in Raleigh | Syntecho',
    description:
      'Syntecho is a leading ERP software development company offering custom ERP systems, business process automation, and enterprise Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/erp-software-development/raleigh',
  },
}

export default function ErpSoftwareDevelopmentRaleighPage() {
  return (
    <main>
      <ERPSoftwareDevelopmentPage config={erpCityPages.raleigh} />
    </main>
  )
}
