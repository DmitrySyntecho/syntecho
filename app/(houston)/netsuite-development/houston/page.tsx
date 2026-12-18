import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import { netsuiteCityPages } from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = netsuiteCityPages.houston.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/houston',
  },
  title: 'NetSuite Development Services in Houston | Syntecho',
  description:
    "Unlock the full potential of NetSuite with Syntecho's services in Houston. We configure and optimize your NetSuite ERP for peak business performance.",
  openGraph: {
    images: ogImage('NetSuite Development Services in Houston | Syntecho', '/netsuite-development/houston'),
    title: 'NetSuite Development Services in Houston | Syntecho',
    description:
      "Unlock the full potential of NetSuite with Syntecho's services in Houston. We configure and optimize your NetSuite ERP for peak business performance.",
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/houston',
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

export default function NetSuiteDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <NetSuiteDevelopmentPage config={netsuiteCityPages.houston} />
    </main>
  )
}
