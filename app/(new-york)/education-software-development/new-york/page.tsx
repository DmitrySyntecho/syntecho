import type { Metadata } from 'next'
import { EducationSoftwareDevelopmentPage } from '@/components/education-software-development/education-software-development-page'
import { educationCityPages } from '@/lib/education-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = educationCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/education-software-development/new-york',
  },
  title: 'Education Software Development Company in New York | Syntecho',
  description:
    'Partner with Syntecho, a trusted education software company in New York. We build digital learning platforms for schools, universities, and EdTech innovators.',
  openGraph: {
    images: ogImage('Education Software Development Company in New York | Syntecho', '/education-software-development/new-york'),
    title: 'Education Software Development Company in New York | Syntecho',
    description:
      'Partner with Syntecho, a trusted education software company in New York. We build digital learning platforms for schools, universities, and EdTech innovators.',
    type: 'website',
    url: 'https://www.syntecho.com/education-software-development/new-york',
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

export default function EducationSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EducationSoftwareDevelopmentPage config={educationCityPages['new-york']} />
    </main>
  )
}
