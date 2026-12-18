import type { Metadata } from 'next'
import { EcommerceSoftwareDevelopmentPage } from '@/components/ecommerce-software-development/ecommerce-software-development-page'
import { ecommerceCityPages } from '@/lib/ecommerce-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = ecommerceCityPages.houston.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development/houston',
  },
  title: 'Ecommerce Software Development Services in Houston | Syntecho',
  description:
    'Syntecho specializes in ecommerce software in Houston, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  openGraph: {
    images: ogImage('Ecommerce Software Development Services in Houston | Syntecho', '/ecommerce-software-development/houston'),
    title: 'Ecommerce Software Development Services in Houston | Syntecho',
    description:
      'Syntecho specializes in ecommerce software in Houston, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
    type: 'website',
    url: 'https://www.syntecho.com/ecommerce-software-development/houston',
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

export default function EcommerceSoftwareDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EcommerceSoftwareDevelopmentPage config={ecommerceCityPages.houston} />
    </main>
  )
}
