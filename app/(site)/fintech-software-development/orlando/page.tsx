import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentPage } from '@/components/fintech-software-development/fintech-software-development-page'
import { fintechSoftwareDevelopmentCityPages } from '@/lib/fintech-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/orlando',
  },
  title: 'Fintech Software Development Company in Orlando | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in Orlando, Florida. Experience innovation and excellence in every project.',
  keywords:
    'fintech software development company in orlando, fintech software development company in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Fintech Software Development Company in Orlando | Syntecho', '/fintech-software-development/orlando'),
    title: 'Fintech Software Development Company in Orlando | Syntecho',
    description:
      'Syntecho is a Orlando-based leading fintech software development company offering custom payment systems, banking platforms, and financial technology solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/orlando',
  },
}

export default function FintechSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <FintechSoftwareDevelopmentPage config={fintechSoftwareDevelopmentCityPages.orlando} />
    </main>
  )
}
