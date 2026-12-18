import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpIndustryPages } from '@/lib/erp-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: { canonical: '/erp/small-business' },
  title: 'ERP Development for Small Business in USA | Syntecho',
  description:
    'Custom ERP solutions for small businesses. We develop affordable, cloud-based ERP systems that automate your operations and scale as your company grows.',
  openGraph: {
    images: ogImage('ERP Development for Small Business in USA | Syntecho', '/erp/small-business'),
    title: 'ERP Development for Small Business in USA | Syntecho',
    description:
      'Custom ERP solutions for small businesses. We develop affordable, cloud-based ERP systems that automate your operations and scale as your company grows.',
    type: 'website',
    url: 'https://www.syntecho.com/erp/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: erpIndustryPages['small-business'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function ERPSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpIndustryPages['small-business']} />
    </main>
  )
}
