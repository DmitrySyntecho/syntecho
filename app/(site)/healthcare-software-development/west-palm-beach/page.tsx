import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentPage } from '@/components/healthcare-software-development/healthcare-software-development-page'
import { healthcareSoftwareDevelopmentCityPages } from '@/lib/healthcare-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/west-palm-beach',
  },
  title: 'Healthcare Software Development Company in West Palm Beach | Syntecho',
  description:
    'Syntecho specializes in healthcare software development in West Palm Beach, Florida. Partner with us to enhance patient care and streamline operations...',
  keywords:
    'healthcare software development com in west palm beach, healthcare software development com in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Healthcare Software Development Com in West Palm Beach | Syntecho', '/healthcare-software-development/west-palm-beach'),
    title: 'Healthcare Software Development Com in West Palm Beach | Syntecho',
    description:
      'Syntecho is a trusted healthcare software development company offering custom EHR, telemedicine, and patient management software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/west-palm-beach',
  },
}

export default function HealthcareSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <HealthcareSoftwareDevelopmentPage
        config={healthcareSoftwareDevelopmentCityPages['west-palm-beach']}
      />
    </main>
  )
}
