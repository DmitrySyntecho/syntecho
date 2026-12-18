import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import { netsuiteCityPages } from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = netsuiteCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/new-york',
  },
  title: 'NetSuite Development Services in New York | Syntecho',
  description:
    "Unlock the full potential of NetSuite with Syntecho's services in New York. We configure and optimize your NetSuite ERP for peak business performance.",
  openGraph: {
    images: ogImage('NetSuite Development Services in New York | Syntecho', '/netsuite-development/new-york'),
    title: 'NetSuite Development Services in New York | Syntecho',
    description:
      "Unlock the full potential of NetSuite with Syntecho's services in New York. We configure and optimize your NetSuite ERP for peak business performance.",
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/new-york',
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

export default function NetSuiteDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <NetSuiteDevelopmentPage config={netsuiteCityPages['new-york']} />
    </main>
  )
}
