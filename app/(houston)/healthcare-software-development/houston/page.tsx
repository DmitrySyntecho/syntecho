import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentHoustonPageClient } from './healthcare-software-development-houston-page-client'
import { healthcareSoftwareDevelopmentHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/houston',
  },
  title: 'Healthcare Software Development Company in Houston| Syntecho',
  description:
    'Syntecho specializes in healthcare software development in Houston. Partner with us to enhance patient care and streamline operations effectively.',
  keywords:
    'healthcare software development Houston, medical software development Houston, telehealth software Houston',
  openGraph: {
    images: ogImage('Healthcare Software Development Company in Houston| Syntecho', '/healthcare-software-development/houston'),
    title: 'Healthcare Software Development Company in Houston| Syntecho',
    description:
      'Syntecho specializes in healthcare software development in Houston. Partner with us to enhance patient care and streamline operations effectively.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: healthcareSoftwareDevelopmentHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function HealthcareSoftwareDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HealthcareSoftwareDevelopmentHoustonPageClient />
    </main>
  )
}
