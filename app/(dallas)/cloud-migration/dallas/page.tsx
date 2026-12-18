import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationCityPages } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
const faqs = cloudMigrationCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/dallas',
  },
  title: 'Cloud Migration Company in Dallas | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Dallas, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  openGraph: {
    images: ogImage('Cloud Migration Company in Dallas | Syntecho', '/cloud-migration/dallas'),
    title: 'Cloud Migration Company in Dallas | Syntecho',
    description:
      "Elevate your infrastructure with Syntecho's cloud migration services in Dallas, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/dallas',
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

export default function CloudMigrationDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CloudMigrationPage config={cloudMigrationCityPages.dallas} />
    </main>
  )
}
