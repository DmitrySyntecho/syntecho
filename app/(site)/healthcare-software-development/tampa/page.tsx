import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentPage } from '@/components/healthcare-software-development/healthcare-software-development-page'
import { healthcareSoftwareDevelopmentCityPages } from '@/lib/healthcare-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/tampa',
  },
  title: 'Healthcare Software Development Company in Tampa | Syntecho',
  description:
    'Syntecho specializes in healthcare software development in Tampa, Florida. Partner with us to enhance patient care and streamline operations effectively.',
  keywords:
    'healthcare software development company in tampa, healthcare software development company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Healthcare Software Development Company in Tampa | Syntecho', '/healthcare-software-development/tampa'),
    title: 'Healthcare Software Development Company in Tampa | Syntecho',
    description:
      'Syntecho is a Tampa-based trusted healthcare software development company offering custom EHR, telemedicine, and patient management software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/tampa',
  },
}

export default function HealthcareSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <HealthcareSoftwareDevelopmentPage config={healthcareSoftwareDevelopmentCityPages.tampa} />
    </main>
  )
}
