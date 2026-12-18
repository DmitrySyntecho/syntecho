import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpIndustryPages } from '@/lib/erp-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: { canonical: '/erp/logistics-software' },
  title: 'Logistics ERP Development Services in USA | Syntecho',
  description:
    'Custom ERP solutions for logistics businesses. We build fleet management, warehouse automation & supply chain systems tailored to your workflows.',
  openGraph: {
    images: ogImage('Logistics ERP Development Services in USA | Syntecho', '/erp/logistics-software'),
    title: 'Logistics ERP Development Services in USA | Syntecho',
    description:
      'Custom ERP solutions for logistics businesses. We build fleet management, warehouse automation & supply chain systems tailored to your workflows.',
    type: 'website',
    url: 'https://www.syntecho.com/erp/logistics-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: erpIndustryPages['logistics-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function ERPLogisticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpIndustryPages['logistics-software']} />
    </main>
  )
}
