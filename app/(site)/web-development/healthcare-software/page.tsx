import type { Metadata } from 'next'
import { WebDevelopmentHealthcarePageClient } from './web-development-healthcare-page-client'
import { webDevelopmentHealthcareFaqs } from './content'

export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/healthcare-software',
  },
  title: 'Healthcare Web Development Services in USA | Syntecho',
  description:
    'Custom healthcare web development services. We build HIPAA-compliant patient portals, telemedicine platforms & EHR web systems for medical organizations.',
  openGraph: {
    title: 'Healthcare Web Development Services in USA | Syntecho',
    description:
      'Custom healthcare web development services. We build HIPAA-compliant patient portals, telemedicine platforms & EHR web systems for medical organizations.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/healthcare-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentHealthcareFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentHealthcarePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentHealthcarePageClient />
    </main>
  )
}
