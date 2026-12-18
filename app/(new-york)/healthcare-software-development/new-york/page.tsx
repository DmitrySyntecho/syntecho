import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentNewYorkPageClient } from './healthcare-software-development-new-york-page-client'
import { healthcareSoftwareDevelopmentNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/new-york',
  },
  title: 'Healthcare Software Development Company in New York | Syntecho',
  description:
    'Syntecho specializes in healthcare software development in New York. Partner with us to enhance patient care and streamline operations effectively.',
  keywords:
    'healthcare software development New York, medical software development NYC, telehealth software New York',
  openGraph: {
    images: ogImage('Healthcare Software Development Company in New York | Syntecho', '/healthcare-software-development/new-york'),
    title: 'Healthcare Software Development Company in New York | Syntecho',
    description:
      'Syntecho specializes in healthcare software development in New York. Partner with us to enhance patient care and streamline operations effectively.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: healthcareSoftwareDevelopmentNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function HealthcareSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HealthcareSoftwareDevelopmentNewYorkPageClient />
    </main>
  )
}
