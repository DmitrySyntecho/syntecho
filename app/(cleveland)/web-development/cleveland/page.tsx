import type { Metadata } from 'next'
import { WebDevelopmentClevelandPageClient } from './web-development-cleveland-page-client'
import { webDevelopmentClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/cleveland',
  },
  title: 'Web Development Company in Cleveland | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Cleveland, focused on creating scalable digital products that drive success.',
  keywords: 'web development Cleveland, custom web application development Cleveland, web development company Cleveland',
  openGraph: {
    images: ogImage('Web Development Company in Cleveland | Syntecho', '/web-development/cleveland'),
    title: 'Web Development Company in Cleveland | Syntecho',
    description:
      'Elevate your online presence with our expert web development company in Cleveland, focused on creating scalable digital products that drive success.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentClevelandPageClient />
    </main>
  )
}
