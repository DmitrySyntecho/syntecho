import type { Metadata } from 'next'
import { EducationSoftwareDevelopmentPage } from '@/components/education-software-development/education-software-development-page'
import { educationCityPages } from '@/lib/education-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/edtech-software-development/orlando',
  },
  title: 'EdTech Software Development Company in Orlando | Syntecho',
  description: 'EdTech software development company in Orlando building LMS platforms, student portals, and learning apps for Central Florida organizations.',
  keywords: 'edtech software development company in orlando, edtech software development company in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('EdTech Software Development Company in Orlando | Syntecho', '/edtech-software-development/orlando'),
    title: 'EdTech Software Development Company in Orlando | Syntecho',
    description: 'EdTech software development company in Orlando building LMS platforms, student portals, and learning apps for Central Florida organizations.',
    type: 'website',
    url: 'https://www.syntecho.com/edtech-software-development/orlando',
  },
}

export default function EdtechSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <EducationSoftwareDevelopmentPage config={educationCityPages.orlando} />
    </main>
  )
}
