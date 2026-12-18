import type { Metadata } from 'next'
import { WebDevelopmentChicagoPageClient } from './web-development-chicago-page-client'
import { webDevelopmentChicagoFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/chicago',
  },
  title: 'Web Development Company in Chicago | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Chicago, focused on creating scalable digital products that drive success.',
  keywords: 'web development Chicago, custom web application development Chicago, web development company Chicago',
  openGraph: {
    images: ogImage('Web Development Company in Chicago | Syntecho', '/web-development/chicago'),
    title: 'Web Development Company in Chicago | Syntecho',
    description:
      'Elevate your online presence with our expert web development company in Chicago, focused on creating scalable digital products that drive success.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentChicagoPageClient />
    </main>
  )
}
