import type { Metadata } from 'next'
import { EcommerceSoftwareDevelopmentPage } from '@/components/ecommerce-software-development/ecommerce-software-development-page'
import { ecommerceCityPages } from '@/lib/ecommerce-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = ecommerceCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development/dallas',
  },
  title: 'Ecommerce Software Development Services Dallas | Syntecho',
  description:
    'Syntecho specializes in ecommerce software in Dallas, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  openGraph: {
    images: ogImage('Ecommerce Software Development Services Dallas | Syntecho', '/ecommerce-software-development/dallas'),
    title: 'Ecommerce Software Development Services Dallas | Syntecho',
    description:
      'Syntecho specializes in ecommerce software in Dallas, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
    type: 'website',
    url: 'https://www.syntecho.com/ecommerce-software-development/dallas',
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

export default function EcommerceSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EcommerceSoftwareDevelopmentPage config={ecommerceCityPages.dallas} />
    </main>
  )
}
