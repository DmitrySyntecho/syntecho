import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentPage } from '@/components/healthcare-software-development/healthcare-software-development-page'
import { healthcareSoftwareDevelopmentCityPages } from '@/lib/healthcare-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/raleigh',
  },
  title: 'Healthcare Software Development Company in Raleigh | Syntecho',
  description:
    'Syntecho specializes in healthcare software development in Raleigh, North Carolina. Partner with us to enhance patient care and streamline operations...',
  keywords:
    'healthcare software development compan in raleigh, healthcare software development compan in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Healthcare Software Development Compan in Raleigh | Syntecho', '/healthcare-software-development/raleigh'),
    title: 'Healthcare Software Development Compan in Raleigh | Syntecho',
    description:
      'Syntecho is a Raleigh-based trusted healthcare software development company offering custom EHR, telemedicine, and patient management software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/raleigh',
  },
}

export default function HealthcareSoftwareDevelopmentRaleighPage() {
  return (
    <main>
      <HealthcareSoftwareDevelopmentPage config={healthcareSoftwareDevelopmentCityPages.raleigh} />
    </main>
  )
}
