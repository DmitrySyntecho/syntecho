import type { Metadata } from 'next'
import { WebDevelopmentDallasPageClient } from './web-development-dallas-page-client'
import { webDevelopmentDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/dallas',
  },
  title: 'Web Development Company in Dallas | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Dallas, focused on creating scalable digital products that drive success.',
  keywords: 'web development Dallas, custom web application development Dallas, web development company Dallas',
  openGraph: {
    images: ogImage('Web Development Company in Dallas | Syntecho', '/web-development/dallas'),
    title: 'Web Development Company in Dallas | Syntecho',
    description:
      'Elevate your online presence with our expert web development company in Dallas, focused on creating scalable digital products that drive success.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentDallasPageClient />
    </main>
  )
}
