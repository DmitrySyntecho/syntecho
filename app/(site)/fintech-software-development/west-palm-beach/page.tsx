import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentPage } from '@/components/fintech-software-development/fintech-software-development-page'
import { fintechSoftwareDevelopmentCityPages } from '@/lib/fintech-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/west-palm-beach',
  },
  title: 'Fintech Software Development Company in West Palm Beach | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in West Palm Beach, Florida. Experience innovation and excellence in...',
  keywords:
    'fintech software development compan in west palm beach, fintech software development compan in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Fintech Software Development Compan in West Palm Beach | Syntecho', '/fintech-software-development/west-palm-beach'),
    title: 'Fintech Software Development Compan in West Palm Beach | Syntecho',
    description:
      'Syntecho is a leading fintech software development company offering custom payment systems, banking platforms, and financial t Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/west-palm-beach',
  },
}

export default function FintechSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <FintechSoftwareDevelopmentPage
        config={fintechSoftwareDevelopmentCityPages['west-palm-beach']}
      />
    </main>
  )
}
