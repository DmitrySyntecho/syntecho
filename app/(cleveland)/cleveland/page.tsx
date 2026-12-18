import type { Metadata } from 'next'
import { ClevelandPageClient } from './cleveland-page-client'
import { clevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/cleveland',
  },
  title: 'Custom Software Development Company in Cleveland | Syntecho',
  description:
    'Discover a leading software development company in Cleveland, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
  keywords:
    'software development company in cleveland, custom software development cleveland, enterprise software development cleveland, software developer cleveland',
  openGraph: {
    images: ogImage('Custom Software Development Company in Cleveland | Syntecho', '/cleveland'),
    title: 'Custom Software Development Company in Cleveland | Syntecho',
    description:
      'Discover a leading software development company in Cleveland, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: clevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ClevelandPageClient />
    </main>
  )
}
