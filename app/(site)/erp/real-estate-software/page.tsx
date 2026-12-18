import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpIndustryPages } from '@/lib/erp-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: { canonical: '/erp/real-estate-software' },
  title: 'Real Estate ERP Development Services in USA | Syntecho',
  description:
    'Custom ERP solutions for real estate businesses. We build property management, lease tracking & financial reporting systems integrated with your existing tools.',
  openGraph: {
    images: ogImage('Real Estate ERP Development Services in USA | Syntecho', '/erp/real-estate-software'),
    title: 'Real Estate ERP Development Services in USA | Syntecho',
    description:
      'Custom ERP solutions for real estate businesses. We build property management, lease tracking & financial reporting systems integrated with your existing tools.',
    type: 'website',
    url: 'https://www.syntecho.com/erp/real-estate-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: erpIndustryPages['real-estate-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function ERPRealEstatePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpIndustryPages['real-estate-software']} />
    </main>
  )
}
