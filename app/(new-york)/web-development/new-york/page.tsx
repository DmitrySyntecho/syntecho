import type { Metadata } from 'next'
import { WebDevelopmentNewYorkPageClient } from './web-development-new-york-page-client'
import { webDevelopmentNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/new-york',
  },
  title: 'Web Development Company in New York | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in the New York, focused on creating scalable digital products that drive success.',
  keywords: 'web development New York, web development NYC, custom web application development New York',
  openGraph: {
    images: ogImage('Web Development Company in New York | Syntecho', '/web-development/new-york'),
    title: 'Web Development Company in New York | Syntecho',
    description:
      'Elevate your online presence with our expert web development company in the New York, focused on creating scalable digital products that drive success.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentNewYorkPageClient />
    </main>
  )
}
