import type { Metadata } from 'next'
import { TelemedicineSoftwareDevelopmentPage } from '@/components/telemedicine-software-development/telemedicine-software-development-page'
import { telemedicineCityPages } from '@/lib/telemedicine-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = telemedicineCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/telemedicine-software-development/chicago',
  },
  title: 'Telemedicine Software Development Company in Chicago | Syntecho',
  description:
    'Partner with Syntecho for telemedicine software development in Chicago. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for providers.',
  openGraph: {
    images: ogImage('Telemedicine Software Development Company in Chicago | Syntecho', '/telemedicine-software-development/chicago'),
    title: 'Telemedicine Software Development Company in Chicago | Syntecho',
    description:
      'Partner with Syntecho for telemedicine software development in Chicago. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for providers.',
    type: 'website',
    url: 'https://www.syntecho.com/telemedicine-software-development/chicago',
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

export default function TelemedicineSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <TelemedicineSoftwareDevelopmentPage config={telemedicineCityPages.chicago} />
    </main>
  )
}
