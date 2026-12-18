import type { Metadata } from 'next'
import { EducationSoftwareDevelopmentPage } from '@/components/education-software-development/education-software-development-page'
import { educationCityPages } from '@/lib/education-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/edtech-software-development/tampa',
  },
  title: 'EdTech Software Development Company in Tampa | Syntecho',
  description: 'EdTech software development company in Tampa creating LMS platforms, training portals, assessments, and learning apps for Tampa Bay businesses.',
  keywords: 'edtech software development company in tampa, edtech software development company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('EdTech Software Development Company in Tampa | Syntecho', '/edtech-software-development/tampa'),
    title: 'EdTech Software Development Company in Tampa | Syntecho',
    description: 'EdTech software development company in Tampa creating LMS platforms, training portals, assessments, and learning apps for Tampa Bay businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/edtech-software-development/tampa',
  },
}

export default function EdtechSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <EducationSoftwareDevelopmentPage config={educationCityPages.tampa} />
    </main>
  )
}
