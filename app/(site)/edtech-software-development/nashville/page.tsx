import type { Metadata } from 'next'
import { EducationSoftwareDevelopmentPage } from '@/components/education-software-development/education-software-development-page'
import { educationCityPages } from '@/lib/education-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/edtech-software-development/nashville',
  },
  title: 'EdTech Software Development Company in Nashville | Syntecho',
  description: 'Syntecho is a trusted EdTech software development company offering custom e-learning platforms, LMS development, and educational t Serving Nashville, Tennessee.',
  keywords: 'edtech software development company in nashville, edtech software development company in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('EdTech Software Development Company in Nashville | Syntecho', '/edtech-software-development/nashville'),
    title: 'EdTech Software Development Company in Nashville | Syntecho',
    description: 'Syntecho is a trusted EdTech software development company offering custom e-learning platforms, LMS development, and educational t Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/edtech-software-development/nashville',
  },
}

export default function EdtechSoftwareDevelopmentNashvillePage() {
  return (
    <main>
      <EducationSoftwareDevelopmentPage config={educationCityPages.nashville} />
    </main>
  )
}
