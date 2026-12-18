import type { Metadata } from 'next'
import { HealthcareSoftwareDevelopmentChicagoPageClient } from './healthcare-software-development-chicago-page-client'
import { healthcareSoftwareDevelopmentChicagoFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/healthcare-software-development/chicago',
  },
  title: 'Healthcare Software Development Company in Chicago | Syntecho',
  description:
    'Syntecho specializes in healthcare software development in Chicago. Partner with us to enhance patient care and streamline operations effectively.',
  keywords:
    'healthcare software development Chicago, medical software development Chicago, telehealth software Chicago',
  openGraph: {
    images: ogImage('Healthcare Software Development Company in Chicago | Syntecho', '/healthcare-software-development/chicago'),
    title: 'Healthcare Software Development Company in Chicago | Syntecho',
    description:
      'Syntecho specializes in healthcare software development in Chicago. Partner with us to enhance patient care and streamline operations effectively.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: healthcareSoftwareDevelopmentChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function HealthcareSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HealthcareSoftwareDevelopmentChicagoPageClient />
    </main>
  )
}
