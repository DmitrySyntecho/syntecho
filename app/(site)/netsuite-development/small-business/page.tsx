import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import {
  netsuiteSmallBusinessFaqs,
  netsuiteSmallBusinessPageConfig,
} from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/small-business',
  },
  title: 'NetSuite ERP Development for Small Business in USA | Syntecho',
  description:
    'Custom NetSuite ERP development for small businesses. We build tailored modules, integrations & workflows in NetSuite to automate your operations.',
  openGraph: {
    images: ogImage('NetSuite ERP Development for Small Business in USA | Syntecho', '/netsuite-development/small-business'),
    title: 'NetSuite ERP Development for Small Business in USA | Syntecho',
    description:
      'Custom NetSuite ERP development for small businesses. We build tailored modules, integrations & workflows in NetSuite to automate your operations.',
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: netsuiteSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function NetSuiteDevelopmentSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <NetSuiteDevelopmentPage config={netsuiteSmallBusinessPageConfig} />
    </main>
  )
}
