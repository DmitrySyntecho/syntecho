import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentClevelandPageClient } from './healthcare-software-development-cleveland-page-client'
import { healthcareSoftwareDevelopmentClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/cleveland',
  },
  title: 'Healthcare Software Development Company in Celveland | Syntecho',
  description:
    'Syntecho specializes in healthcare software development in Cleveland. Partner with us to enhance patient care and streamline operations effectively.',
  keywords:
    'healthcare software development Cleveland, medical software development Cleveland, telehealth software Cleveland',
  openGraph: {
    images: ogImage('Healthcare Software Development Company in Celveland | Syntecho', '/healthcare-software-development/cleveland'),
    title: 'Healthcare Software Development Company in Celveland | Syntecho',
    description:
      'Syntecho specializes in healthcare software development in Cleveland. Partner with us to enhance patient care and streamline operations effectively.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: healthcareSoftwareDevelopmentClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function HealthcareSoftwareDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HealthcareSoftwareDevelopmentClevelandPageClient />
    </main>
  )
}
