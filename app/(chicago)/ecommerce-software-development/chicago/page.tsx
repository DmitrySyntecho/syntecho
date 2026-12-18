import type { Metadata } from 'next'
import { EcommerceSoftwareDevelopmentPage } from '@/components/ecommerce-software-development/ecommerce-software-development-page'
import { ecommerceCityPages } from '@/lib/ecommerce-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = ecommerceCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development/chicago',
  },
  title: 'Ecommerce Software Development Services in Chicago | Syntecho',
  description:
    'Syntecho specializes in ecommerce software in Chicago, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  openGraph: {
    images: ogImage('Ecommerce Software Development Services in Chicago | Syntecho', '/ecommerce-software-development/chicago'),
    title: 'Ecommerce Software Development Services in Chicago | Syntecho',
    description:
      'Syntecho specializes in ecommerce software in Chicago, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
    type: 'website',
    url: 'https://www.syntecho.com/ecommerce-software-development/chicago',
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

export default function EcommerceSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EcommerceSoftwareDevelopmentPage config={ecommerceCityPages.chicago} />
    </main>
  )
}
