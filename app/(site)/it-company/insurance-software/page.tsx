import type { Metadata } from 'next'
import { ITCompanyInsurancePageClient } from './it-company-insurance-page-client'
import { itCompanyInsuranceFaqs } from './content'

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/insurance-software',
  },
  title: 'IT Services for Insurance Industry in USA | Syntecho',
  description:
    'Custom IT solutions for insurance companies. We develop claims management systems, policy platforms & insurance software tailored to your workflows.',
  keywords:
    'insurance it services usa, insurance software development usa, claims management software, policy administration platform, insurance technology consulting',
  openGraph: {
    title: 'IT Services for Insurance Industry in USA | Syntecho',
    description:
      'Custom IT solutions for insurance companies. We develop claims management systems, policy platforms & insurance software tailored to your workflows.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/insurance-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyInsuranceFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyInsurancePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyInsurancePageClient />
    </main>
  )
}
