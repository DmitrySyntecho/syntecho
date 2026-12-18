import type { Metadata } from 'next'
import { DallasPageClient } from './dallas-page-client'
import { dallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/dallas',
  },
  title: 'Custom Software Development Company in Dallas | Syntecho',
  description:
    'Discover a leading software development company in Dallas, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
  keywords:
    'software development company in dallas, custom software development dallas, enterprise software development dallas, software developer dallas',
  openGraph: {
    images: ogImage('Custom Software Development Company in Dallas | Syntecho', '/dallas'),
    title: 'Custom Software Development Company in Dallas | Syntecho',
    description:
      'Discover a leading software development company in Dallas, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function DallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DallasPageClient />
    </main>
  )
}
