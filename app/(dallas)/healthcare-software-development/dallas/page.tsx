import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentDallasPageClient } from './healthcare-software-development-dallas-page-client'
import { healthcareSoftwareDevelopmentDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/dallas',
  },
  title: 'Healthcare Software Development Company in Dallas| Syntecho',
  description:
    'Syntecho specializes in healthcare software development in Dallas. Partner with us to enhance patient care and streamline operations effectively.',
  keywords:
    'healthcare software development Dallas, medical software development Dallas, telehealth software Dallas',
  openGraph: {
    images: ogImage('Healthcare Software Development Company in Dallas| Syntecho', '/healthcare-software-development/dallas'),
    title: 'Healthcare Software Development Company in Dallas| Syntecho',
    description:
      'Syntecho specializes in healthcare software development in Dallas. Partner with us to enhance patient care and streamline operations effectively.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: healthcareSoftwareDevelopmentDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function HealthcareSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HealthcareSoftwareDevelopmentDallasPageClient />
    </main>
  )
}
