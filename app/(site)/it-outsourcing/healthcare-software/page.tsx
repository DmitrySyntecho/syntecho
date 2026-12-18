import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import {
  itOutsourcingHealthcareFaqs,
  itOutsourcingHealthcarePageConfig,
} from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/healthcare-software',
  },
  title: 'IT Outsourcing for Healthcare Industry in USA | Syntecho',
  description:
    'Dedicated IT outsourcing for healthcare organizations. We provide skilled development teams to build, maintain & scale your healthcare software solutions.',
  openGraph: {
    images: ogImage('IT Outsourcing for Healthcare Industry in USA | Syntecho', '/it-outsourcing/healthcare-software'),
    title: 'IT Outsourcing for Healthcare Industry in USA | Syntecho',
    description:
      'Dedicated IT outsourcing for healthcare organizations. We provide skilled development teams to build, maintain & scale your healthcare software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/healthcare-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itOutsourcingHealthcareFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITOutsourcingHealthcarePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITOutsourcingPage config={itOutsourcingHealthcarePageConfig} />
    </main>
  )
}
