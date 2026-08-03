import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentChicagoPageClient } from './logistics-software-development-chicago-page-client'
import { logisticsSoftwareDevelopmentChicagoFaqs } from './content'

export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/chicago',
  },
  title: 'Logistics Software Development Company in Chicago | Syntecho',
  description:
    'Transform your logistics operations with Syntecho, a premier software development company in Chicago, specializing in tailored solutions for your business needs.',
  openGraph: {
    title: 'Logistics Software Development Company in Chicago | Syntecho',
    description:
      'Transform your logistics operations with Syntecho, a premier software development company in Chicago, specializing in tailored solutions for your business needs.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: logisticsSoftwareDevelopmentChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function LogisticsSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <LogisticsSoftwareDevelopmentChicagoPageClient />
    </main>
  )
}
