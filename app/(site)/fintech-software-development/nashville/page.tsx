import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentPage } from '@/components/fintech-software-development/fintech-software-development-page'
import { fintechSoftwareDevelopmentCityPages } from '@/lib/fintech-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/nashville',
  },
  title: 'Fintech Software Development Company in Nashville | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in Nashville, Tennessee. Experience innovation and excellence in every...',
  keywords:
    'fintech software development company in nashville, fintech software development company in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Fintech Software Development Company in Nashville | Syntecho', '/fintech-software-development/nashville'),
    title: 'Fintech Software Development Company in Nashville | Syntecho',
    description:
      'Syntecho is a leading fintech software development company offering custom payment systems, banking platforms, and financial technology solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/nashville',
  },
}

export default function FintechSoftwareDevelopmentNashvillePage() {
  return (
    <main>
      <FintechSoftwareDevelopmentPage config={fintechSoftwareDevelopmentCityPages.nashville} />
    </main>
  )
}
