import type { Metadata } from 'next'
import { SoftwareConsultingPage } from '@/components/software-consulting/software-consulting-page'
import { softwareConsultingCityPages } from '@/lib/software-consulting-document-content'

import { ogImage } from '@/lib/og'
const faqs = softwareConsultingCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/software-consulting/chicago',
  },
  title: 'Software Consulting Company in Chicago | Syntecho',
  description:
    "Unlock your business potential with Syntecho's software consulting in Chicago. We plan, architect, and deliver complex software initiatives with precision.",
  openGraph: {
    images: ogImage('Software Consulting Company in Chicago | Syntecho', '/software-consulting/chicago'),
    title: 'Software Consulting Company in Chicago | Syntecho',
    description:
      "Unlock your business potential with Syntecho's software consulting in Chicago. We plan, architect, and deliver complex software initiatives with precision.",
    type: 'website',
    url: 'https://www.syntecho.com/software-consulting/chicago',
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

export default function SoftwareConsultingChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SoftwareConsultingPage config={softwareConsultingCityPages.chicago} />
    </main>
  )
}
