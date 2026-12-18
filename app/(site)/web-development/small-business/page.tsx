import type { Metadata } from 'next'
import { WebDevelopmentSmallBusinessPageClient } from './web-development-small-business-page-client'
import { webDevelopmentSmallBusinessFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/small-business',
  },
  title: 'Web Development for Small Business in USA | Syntecho',
  description:
    'Affordable custom web development for small businesses. We build websites and web apps tailored to your business goals, budget & target audience.',
  openGraph: {
    images: ogImage('Web Development for Small Business in USA | Syntecho', '/web-development/small-business'),
    title: 'Web Development for Small Business in USA | Syntecho',
    description:
      'Affordable custom web development for small businesses. We build websites and web apps tailored to your business goals, budget & target audience.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentSmallBusinessPageClient />
    </main>
  )
}
