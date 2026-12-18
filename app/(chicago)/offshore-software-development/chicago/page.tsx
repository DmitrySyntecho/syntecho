import type { Metadata } from 'next'
import { OffshoreSoftwareDevelopmentPage } from '@/components/offshore-software-development/offshore-software-development-page'
import { offshoreChicagoFaqs, offshoreCityPages } from '@/lib/offshore-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/offshore-software-development/chicago',
  },
  title: 'Offshore Software Development Company in Chicago | Syntecho',
  description:
    'Discover a trusted offshore software development company in Chicago, delivering scalable solutions with expert engineering talent and seamless collaboration.',
  openGraph: {
    images: ogImage('Offshore Software Development Company in Chicago | Syntecho', '/offshore-software-development/chicago'),
    title: 'Offshore Software Development Company in Chicago | Syntecho',
    description:
      'Discover a trusted offshore software development company in Chicago, delivering scalable solutions with expert engineering talent and seamless collaboration.',
    type: 'website',
    url: 'https://www.syntecho.com/offshore-software-development/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: offshoreChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OffshoreSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OffshoreSoftwareDevelopmentPage config={offshoreCityPages.chicago} />
    </main>
  )
}
