import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentPage } from '@/components/healthcare-software-development/healthcare-software-development-page'
import { healthcareSoftwareDevelopmentCityPages } from '@/lib/healthcare-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/orlando',
  },
  title: 'Healthcare Software Development Company in Orlando | Syntecho',
  description:
    'Syntecho specializes in healthcare software development in Orlando, Florida. Partner with us to enhance patient care and streamline operations effectively.',
  keywords:
    'healthcare software development compan in orlando, healthcare software development compan in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Healthcare Software Development Compan in Orlando | Syntecho', '/healthcare-software-development/orlando'),
    title: 'Healthcare Software Development Compan in Orlando | Syntecho',
    description:
      'Syntecho is a Orlando-based trusted healthcare software development company offering custom EHR, telemedicine, and patient management software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/orlando',
  },
}

export default function HealthcareSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <HealthcareSoftwareDevelopmentPage config={healthcareSoftwareDevelopmentCityPages.orlando} />
    </main>
  )
}
