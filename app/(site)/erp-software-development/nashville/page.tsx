import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpCityPages } from '@/lib/erp-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development/nashville',
  },
  title: 'ERP Software Development Services in Nashville | Syntecho',
  description:
    "Transform your operations with Syntecho's custom ERP solutions in Nashville, unifying business workflows to drive efficiency, visibility, and long-term growth.",
  keywords:
    'erp software development company in nashville, erp software development company in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('ERP Software Development Company in Nashville | Syntecho', '/erp-software-development/nashville'),
    title: 'ERP Software Development Company in Nashville | Syntecho',
    description:
      'Syntecho is a leading ERP software development company offering custom ERP systems, business process automation, and enterprise re Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/erp-software-development/nashville',
  },
}

export default function ErpSoftwareDevelopmentNashvillePage() {
  return (
    <main>
      <ERPSoftwareDevelopmentPage config={erpCityPages.nashville} />
    </main>
  )
}
