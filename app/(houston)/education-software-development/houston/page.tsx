import type { Metadata } from 'next'
import { EducationSoftwareDevelopmentPage } from '@/components/education-software-development/education-software-development-page'
import { educationCityPages } from '@/lib/education-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = educationCityPages.houston.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/education-software-development/houston',
  },
  title: 'Education Software Development Company in Houston | Syntecho',
  description:
    'Partner with Syntecho, a trusted education software company in Houston. We build digital learning platforms for schools, universities, and EdTech innovators.',
  openGraph: {
    images: ogImage('Education Software Development Company in Houston | Syntecho', '/education-software-development/houston'),
    title: 'Education Software Development Company in Houston | Syntecho',
    description:
      'Partner with Syntecho, a trusted education software company in Houston. We build digital learning platforms for schools, universities, and EdTech innovators.',
    type: 'website',
    url: 'https://www.syntecho.com/education-software-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function EducationSoftwareDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EducationSoftwareDevelopmentPage config={educationCityPages.houston} />
    </main>
  )
}
