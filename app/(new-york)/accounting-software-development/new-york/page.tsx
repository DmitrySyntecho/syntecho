import type { Metadata } from 'next'
import { AccountingSoftwareDevelopmentPage } from '@/components/accounting-software-development/accounting-software-development-page'
import { accountingCityPages } from '@/lib/accounting-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = accountingCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/accounting-software-development/new-york',
  },
  title: 'Custom Accounting Software Development in New York | Syntecho',
  description:
    'Syntecho specializes in custom accounting software in New York for finance teams and enterprises seeking tailored financial management and reporting solutions.',
  openGraph: {
    images: ogImage('Custom Accounting Software Development in New York | Syntecho', '/accounting-software-development/new-york'),
    title: 'Custom Accounting Software Development in New York | Syntecho',
    description:
      'Syntecho specializes in custom accounting software in New York for finance teams and enterprises seeking tailored financial management and reporting solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/accounting-software-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function AccountingSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AccountingSoftwareDevelopmentPage config={accountingCityPages['new-york']} />
    </main>
  )
}
