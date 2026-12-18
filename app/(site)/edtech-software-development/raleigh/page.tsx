import type { Metadata } from 'next'
import { EducationSoftwareDevelopmentPage } from '@/components/education-software-development/education-software-development-page'
import { educationCityPages } from '@/lib/education-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/edtech-software-development/raleigh',
  },
  title: 'EdTech Software Development Company in Raleigh | Syntecho',
  description: 'EdTech software development company in Raleigh building LMS platforms, student portals, and learning tools for the Research Triangle market.',
  keywords: 'edtech software development company in raleigh, edtech software development company in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('EdTech Software Development Company in Raleigh | Syntecho', '/edtech-software-development/raleigh'),
    title: 'EdTech Software Development Company in Raleigh | Syntecho',
    description: 'EdTech software development company in Raleigh building LMS platforms, student portals, and learning tools for the Research Triangle market.',
    type: 'website',
    url: 'https://www.syntecho.com/edtech-software-development/raleigh',
  },
}

export default function EdtechSoftwareDevelopmentRaleighPage() {
  return (
    <main>
      <EducationSoftwareDevelopmentPage config={educationCityPages.raleigh} />
    </main>
  )
}
