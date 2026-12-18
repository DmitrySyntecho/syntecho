import type { Metadata } from 'next'
import { TelemedicineSoftwareDevelopmentPage } from '@/components/telemedicine-software-development/telemedicine-software-development-page'
import { telemedicineCityPages } from '@/lib/telemedicine-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = telemedicineCityPages.cleveland.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/telemedicine-software-development/cleveland',
  },
  title: 'Telemedicine Software Development Company in Cleveland | Syntecho',
  description:
    'Partner with Syntecho for telemedicine software development in Cleveland. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for providers.',
  openGraph: {
    images: ogImage('Telemedicine Software Development Company in Cleveland | Syntecho', '/telemedicine-software-development/cleveland'),
    title: 'Telemedicine Software Development Company in Cleveland | Syntecho',
    description:
      'Partner with Syntecho for telemedicine software development in Cleveland. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for providers.',
    type: 'website',
    url: 'https://www.syntecho.com/telemedicine-software-development/cleveland',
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

export default function TelemedicineSoftwareDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <TelemedicineSoftwareDevelopmentPage config={telemedicineCityPages.cleveland} />
    </main>
  )
}
