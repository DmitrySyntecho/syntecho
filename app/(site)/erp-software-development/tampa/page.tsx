import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpCityPages } from '@/lib/erp-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development/tampa',
  },
  title: 'ERP Software Development Services in Tampa | Syntecho',
  description:
    "Transform your operations with Syntecho's custom ERP solutions in Tampa, unifying business workflows to drive efficiency, visibility, and long-term growth.",
  keywords:
    'erp software development company in tampa, erp software development company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('ERP Software Development Company in Tampa | Syntecho', '/erp-software-development/tampa'),
    title: 'ERP Software Development Company in Tampa | Syntecho',
    description:
      'Syntecho is a leading ERP software development company offering custom ERP systems, business process automation, and enterprise resource Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/erp-software-development/tampa',
  },
}

export default function ErpSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <ERPSoftwareDevelopmentPage config={erpCityPages.tampa} />
    </main>
  )
}
