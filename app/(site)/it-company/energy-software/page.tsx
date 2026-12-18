import type { Metadata } from 'next'
import { ITCompanyEnergyPageClient } from './it-company-energy-page-client'
import { itCompanyEnergyFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/energy-software',
  },
  title: 'IT Services for Energy Industry in USA | Syntecho',
  description:
    'Custom IT solutions for energy companies. We develop energy management systems, grid monitoring software & asset tracking platforms tailored to your needs.',
  keywords:
    'energy it services usa, energy software development usa, scada integration, ot security services, energy asset management software',
  openGraph: {
    images: ogImage('IT Services for Energy Industry in USA | Syntecho', '/it-company/energy-software'),
    title: 'IT Services for Energy Industry in USA | Syntecho',
    description:
      'Custom IT solutions for energy companies. We develop energy management systems, grid monitoring software & asset tracking platforms tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/energy-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyEnergyFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyEnergyPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyEnergyPageClient />
    </main>
  )
}
