import type { Metadata } from 'next'
import { EducationSoftwareDevelopmentPage } from '@/components/education-software-development/education-software-development-page'
import { educationCityPages } from '@/lib/education-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/edtech-software-development/west-palm-beach',
  },
  title: 'EdTech Software Development Company in West Palm Beach | Syntecho',
  description: 'Syntecho is a trusted EdTech software development company offering custom e-learning platforms, LMS development, and education Serving West Palm Beach, Florida.',
  keywords: 'edtech software development company in west palm beach, edtech software development company in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('EdTech Software Development Company in West Palm Beach | Syntecho', '/edtech-software-development/west-palm-beach'),
    title: 'EdTech Software Development Company in West Palm Beach | Syntecho',
    description: 'Syntecho is a trusted EdTech software development company offering custom e-learning platforms, LMS development, and education Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/edtech-software-development/west-palm-beach',
  },
}

export default function EdtechSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <EducationSoftwareDevelopmentPage config={educationCityPages['west-palm-beach']} />
    </main>
  )
}
