import type { Metadata } from 'next'
import { TelemedicineSoftwareDevelopmentPage } from '@/components/telemedicine-software-development/telemedicine-software-development-page'
import { telemedicineCityPages } from '@/lib/telemedicine-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = telemedicineCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/telemedicine-software-development/dallas',
  },
  title: 'Telemedicine Software Development Company in Dallas | Syntecho',
  description:
    'Partner with Syntecho for telemedicine software development in Dallas. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for providers.',
  openGraph: {
    images: ogImage('Telemedicine Software Development Company in Dallas | Syntecho', '/telemedicine-software-development/dallas'),
    title: 'Telemedicine Software Development Company in Dallas | Syntecho',
    description:
      'Partner with Syntecho for telemedicine software development in Dallas. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for providers.',
    type: 'website',
    url: 'https://www.syntecho.com/telemedicine-software-development/dallas',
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

export default function TelemedicineSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <TelemedicineSoftwareDevelopmentPage config={telemedicineCityPages.dallas} />
    </main>
  )
}
