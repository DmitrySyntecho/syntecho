import type { Metadata } from 'next'
import { ITCompanyLogisticsPageClient } from './it-company-logistics-page-client'
import { itCompanyLogisticsFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/logistics-software',
  },
  title: 'IT Services for Logistics & Supply Chain in USA | Syntecho',
  description:
    'Custom IT solutions for logistics companies. We build fleet management, route optimization, warehouse software & supply chain platforms from scratch.',
  keywords:
    'logistics it services usa, logistics software development usa, supply chain software development, tms development, wms development',
  openGraph: {
    images: ogImage('IT Services for Logistics & Supply Chain in USA | Syntecho', '/it-company/logistics-software'),
    title: 'IT Services for Logistics & Supply Chain in USA | Syntecho',
    description:
      'Custom IT solutions for logistics companies. We build fleet management, route optimization, warehouse software & supply chain platforms from scratch.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/logistics-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyLogisticsFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyLogisticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyLogisticsPageClient />
    </main>
  )
}
