import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpIndustryPages } from '@/lib/erp-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: { canonical: '/erp/automotive-software-development' },
  title: 'Automotive ERP Development Services in USA | Syntecho',
  description:
    'Custom ERP solutions for automotive companies. We build dealer management, parts inventory, production planning & supply chain systems from scratch.',
  openGraph: {
    images: ogImage('Automotive ERP Development Services in USA | Syntecho', '/erp/automotive-software-development'),
    title: 'Automotive ERP Development Services in USA | Syntecho',
    description:
      'Custom ERP solutions for automotive companies. We build dealer management, parts inventory, production planning & supply chain systems from scratch.',
    type: 'website',
    url: 'https://www.syntecho.com/erp/automotive-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: erpIndustryPages['automotive-software-development'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function ERPAutomotivePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpIndustryPages['automotive-software-development']} />
    </main>
  )
}
