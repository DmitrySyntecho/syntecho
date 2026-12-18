import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpCityPages } from '@/lib/erp-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development/orlando',
  },
  title: 'ERP Software Development Services in Orlando | Syntecho',
  description:
    "Transform your operations with Syntecho's custom ERP solutions in Orlando, unifying business workflows to drive efficiency, visibility, and long-term growth.",
  keywords:
    'erp software development company in orlando, erp software development company in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('ERP Software Development Company in Orlando | Syntecho', '/erp-software-development/orlando'),
    title: 'ERP Software Development Company in Orlando | Syntecho',
    description:
      'Syntecho is a leading ERP software development company offering custom ERP systems, business process automation, and enterprise resour Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/erp-software-development/orlando',
  },
}

export default function ErpSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <ERPSoftwareDevelopmentPage config={erpCityPages.orlando} />
    </main>
  )
}
