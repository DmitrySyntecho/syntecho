import type { Metadata } from 'next'
import { WebDevelopmentHoustonPageClient } from './web-development-houston-page-client'
import { webDevelopmentHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/houston',
  },
  title: 'Web Development Company in Houston | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Houston, focused on creating scalable digital products that drive success.',
  keywords: 'web development Houston, custom web application development Houston, web development company Houston',
  openGraph: {
    images: ogImage('Web Development Company in Houston | Syntecho', '/web-development/houston'),
    title: 'Web Development Company in Houston | Syntecho',
    description:
      'Elevate your online presence with our expert web development company in Houston, focused on creating scalable digital products that drive success.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentHoustonPageClient />
    </main>
  )
}
