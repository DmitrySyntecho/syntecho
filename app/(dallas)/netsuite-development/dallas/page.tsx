import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import { netsuiteCityPages } from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = netsuiteCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/dallas',
  },
  title: 'NetSuite Development Services in Dallas | Syntecho',
  description:
    "Unlock the full potential of NetSuite with Syntecho's services in Dallas. We configure and optimize your NetSuite ERP for peak business performance.",
  openGraph: {
    images: ogImage('NetSuite Development Services in Dallas | Syntecho', '/netsuite-development/dallas'),
    title: 'NetSuite Development Services in Dallas | Syntecho',
    description:
      "Unlock the full potential of NetSuite with Syntecho's services in Dallas. We configure and optimize your NetSuite ERP for peak business performance.",
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/dallas',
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

export default function NetSuiteDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <NetSuiteDevelopmentPage config={netsuiteCityPages.dallas} />
    </main>
  )
}
