import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpIndustryPages } from '@/lib/erp-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: { canonical: '/erp/insurance-software' },
  title: 'Insurance ERP Development Services in USA | Syntecho',
  description:
    'Custom ERP solutions for insurance companies. We develop policy management, claims automation & financial reporting systems tailored to your workflows.',
  openGraph: {
    images: ogImage('Insurance ERP Development Services in USA | Syntecho', '/erp/insurance-software'),
    title: 'Insurance ERP Development Services in USA | Syntecho',
    description:
      'Custom ERP solutions for insurance companies. We develop policy management, claims automation & financial reporting systems tailored to your workflows.',
    type: 'website',
    url: 'https://www.syntecho.com/erp/insurance-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: erpIndustryPages['insurance-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function ERPInsurancePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpIndustryPages['insurance-software']} />
    </main>
  )
}
