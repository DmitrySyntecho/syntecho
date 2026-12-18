import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import { itSecurityServicesCityPages } from '@/lib/it-security-services-document-content'

import { ogImage } from '@/lib/og'
const faqs = itSecurityServicesCityPages.cleveland.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/cleveland',
  },
  title: 'IT Security Solutions & Services in Cleveland | Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Cleveland, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  openGraph: {
    images: ogImage('IT Security Solutions & Services in Cleveland | Syntecho', '/it-security-services/cleveland'),
    title: 'IT Security Solutions & Services in Cleveland | Syntecho',
    description:
      "Protect your business with Syntecho's IT security services in Cleveland, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
    type: 'website',
    url: 'https://www.syntecho.com/it-security-services/cleveland',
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

export default function ITSecurityServicesClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSecurityServicesPage config={itSecurityServicesCityPages.cleveland} />
    </main>
  )
}
