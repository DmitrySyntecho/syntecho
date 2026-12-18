import type { Metadata } from 'next'
import { OffshoreSoftwareDevelopmentPage } from '@/components/offshore-software-development/offshore-software-development-page'
import { offshoreCityPages, offshoreNewYorkFaqs } from '@/lib/offshore-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/offshore-software-development/new-york',
  },
  title: 'Offshore Software Development Company in New York | Syntecho',
  description:
    'Discover a trusted offshore software development company in New York, delivering scalable solutions with expert engineering talent and seamless collaboration.',
  openGraph: {
    images: ogImage('Offshore Software Development Company in New York | Syntecho', '/offshore-software-development/new-york'),
    title: 'Offshore Software Development Company in New York | Syntecho',
    description:
      'Discover a trusted offshore software development company in New York, delivering scalable solutions with expert engineering talent and seamless collaboration.',
    type: 'website',
    url: 'https://www.syntecho.com/offshore-software-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: offshoreNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OffshoreSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OffshoreSoftwareDevelopmentPage config={offshoreCityPages['new-york']} />
    </main>
  )
}
