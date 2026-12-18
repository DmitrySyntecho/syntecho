import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpIndustryPages } from '@/lib/erp-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: { canonical: '/erp/energy-software' },
  title: 'Energy ERP Development Services in USA | Syntecho',
  description:
    'Custom ERP solutions for energy companies. We develop asset management, resource planning & regulatory compliance systems tailored to the energy sector.',
  openGraph: {
    images: ogImage('Energy ERP Development Services in USA | Syntecho', '/erp/energy-software'),
    title: 'Energy ERP Development Services in USA | Syntecho',
    description:
      'Custom ERP solutions for energy companies. We develop asset management, resource planning & regulatory compliance systems tailored to the energy sector.',
    type: 'website',
    url: 'https://www.syntecho.com/erp/energy-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: erpIndustryPages['energy-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function ERPEnergyPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpIndustryPages['energy-software']} />
    </main>
  )
}
