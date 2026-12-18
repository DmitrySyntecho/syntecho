import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentPage } from '@/components/healthcare-software-development/healthcare-software-development-page'
import { healthcareSoftwareDevelopmentCityPages } from '@/lib/healthcare-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/nashville',
  },
  title: 'Healthcare Software Development Company in Nashville | Syntecho',
  description:
    'Syntecho specializes in healthcare software development in Nashville, Tennessee. Partner with us to enhance patient care and streamline operations effectively.',
  keywords:
    'healthcare software development comp in nashville, healthcare software development comp in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Healthcare Software Development Comp in Nashville | Syntecho', '/healthcare-software-development/nashville'),
    title: 'Healthcare Software Development Comp in Nashville | Syntecho',
    description:
      'Syntecho is a Nashville-based trusted healthcare software development company offering custom EHR, telemedicine, and patient management software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/nashville',
  },
}

export default function HealthcareSoftwareDevelopmentNashvillePage() {
  return (
    <main>
      <HealthcareSoftwareDevelopmentPage config={healthcareSoftwareDevelopmentCityPages.nashville} />
    </main>
  )
}
