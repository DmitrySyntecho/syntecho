import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import { itSecurityServicesCityPages } from '@/lib/it-security-services-document-content'

import { ogImage } from '@/lib/og'
const faqs = itSecurityServicesCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/new-york',
  },
  title: 'IT Security Solutions & Services in New York | Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in New York, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  openGraph: {
    images: ogImage('IT Security Solutions & Services in New York | Syntecho', '/it-security-services/new-york'),
    title: 'IT Security Solutions & Services in New York | Syntecho',
    description:
      "Protect your business with Syntecho's IT security services in New York, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
    type: 'website',
    url: 'https://www.syntecho.com/it-security-services/new-york',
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

export default function ITSecurityServicesNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSecurityServicesPage config={itSecurityServicesCityPages['new-york']} />
    </main>
  )
}
