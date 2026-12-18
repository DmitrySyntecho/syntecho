import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import { itSecurityServicesCityPages } from '@/lib/it-security-services-document-content'

import { ogImage } from '@/lib/og'
const faqs = itSecurityServicesCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/chicago',
  },
  title: 'IT Security Solutions & Services in Chicago | Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Chicago, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  openGraph: {
    images: ogImage('IT Security Solutions & Services in Chicago | Syntecho', '/it-security-services/chicago'),
    title: 'IT Security Solutions & Services in Chicago | Syntecho',
    description:
      "Protect your business with Syntecho's IT security services in Chicago, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
    type: 'website',
    url: 'https://www.syntecho.com/it-security-services/chicago',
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

export default function ITSecurityServicesChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSecurityServicesPage config={itSecurityServicesCityPages.chicago} />
    </main>
  )
}
