import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentPage } from '@/components/fintech-software-development/fintech-software-development-page'
import { fintechSoftwareDevelopmentCityPages } from '@/lib/fintech-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/tampa',
  },
  title: 'Fintech Software Development Company in Tampa | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in Tampa, Florida. Experience innovation and excellence in every project.',
  keywords:
    'fintech software development company in tampa, fintech software development company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Fintech Software Development Company in Tampa | Syntecho', '/fintech-software-development/tampa'),
    title: 'Fintech Software Development Company in Tampa | Syntecho',
    description:
      'Syntecho is a Tampa-based leading fintech software development company offering custom payment systems, banking platforms, and financial technology solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/tampa',
  },
}

export default function FintechSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <FintechSoftwareDevelopmentPage config={fintechSoftwareDevelopmentCityPages.tampa} />
    </main>
  )
}
