import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentPage } from '@/components/fintech-software-development/fintech-software-development-page'
import { fintechSoftwareDevelopmentCityPages } from '@/lib/fintech-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/raleigh',
  },
  title: 'Fintech Software Development Company in Raleigh | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in Raleigh, North Carolina. Experience innovation and excellence in...',
  keywords:
    'fintech software development company in raleigh, fintech software development company in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Fintech Software Development Company in Raleigh | Syntecho', '/fintech-software-development/raleigh'),
    title: 'Fintech Software Development Company in Raleigh | Syntecho',
    description:
      'Syntecho is a Raleigh-based leading fintech software development company offering custom payment systems, banking platforms, and financial technology solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/raleigh',
  },
}

export default function FintechSoftwareDevelopmentRaleighPage() {
  return (
    <main>
      <FintechSoftwareDevelopmentPage config={fintechSoftwareDevelopmentCityPages.raleigh} />
    </main>
  )
}
