import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpIndustryPages } from '@/lib/erp-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: { canonical: '/erp/healthcare-software' },
  title: 'Healthcare ERP Development Services in USA | Syntecho',
  description:
    'Custom ERP development for healthcare organizations. We build HIPAA-compliant systems integrating billing, operations & clinical data into one platform.',
  openGraph: {
    images: ogImage('Healthcare ERP Development Services in USA | Syntecho', '/erp/healthcare-software'),
    title: 'Healthcare ERP Development Services in USA | Syntecho',
    description:
      'Custom ERP development for healthcare organizations. We build HIPAA-compliant systems integrating billing, operations & clinical data into one platform.',
    type: 'website',
    url: 'https://www.syntecho.com/erp/healthcare-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: erpIndustryPages['healthcare-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function ERPHealthcarePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpIndustryPages['healthcare-software']} />
    </main>
  )
}
