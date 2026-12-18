import type { Metadata } from 'next'
import { CustomCRMDevelopmentPage } from '@/components/custom-crm-development/custom-crm-development-page'
import {
  customCrmDevelopmentFaqs,
  customCrmDevelopmentPageConfig,
} from '@/lib/custom-crm-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-crm-development',
  },
  title: 'Custom CRM Development Company | CRM Software Developers Syntecho',
  description:
    'Need a custom CRM system? Our team of CRM developers builds tailored CRM software solutions for your business. Contact us for a free discovery call.',
  openGraph: {
    images: ogImage('Custom CRM Development Company | CRM Software Developers Syntecho', '/custom-crm-development'),
    title: 'Custom CRM Development Company | CRM Software Developers Syntecho',
    description:
      'Need a custom CRM system? Our team of CRM developers builds tailored CRM software solutions for your business. Contact us for a free discovery call.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-crm-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: customCrmDevelopmentFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function CustomCrmDevelopmentPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CustomCRMDevelopmentPage config={customCrmDevelopmentPageConfig} />
    </main>
  )
}
