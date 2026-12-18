import type { Metadata } from 'next'
import { HoustonPageClient } from './houston-page-client'
import { houstonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/houston',
  },
  title: 'Custom Software Development Company in Houston | Syntecho',
  description:
    'Discover a leading software development company in Houston, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
  keywords:
    'software development company in houston, custom software development houston, enterprise software development houston, software developer houston',
  openGraph: {
    images: ogImage('Custom Software Development Company in Houston | Syntecho', '/houston'),
    title: 'Custom Software Development Company in Houston | Syntecho',
    description:
      'Discover a leading software development company in Houston, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: houstonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function HoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HoustonPageClient />
    </main>
  )
}
