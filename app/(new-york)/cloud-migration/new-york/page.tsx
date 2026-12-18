import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationCityPages } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
const faqs = cloudMigrationCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/new-york',
  },
  title: 'Cloud Migration Company in New York | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in New York, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  openGraph: {
    images: ogImage('Cloud Migration Company in New York | Syntecho', '/cloud-migration/new-york'),
    title: 'Cloud Migration Company in New York | Syntecho',
    description:
      "Elevate your infrastructure with Syntecho's cloud migration services in New York, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/new-york',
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

export default function CloudMigrationNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CloudMigrationPage config={cloudMigrationCityPages['new-york']} />
    </main>
  )
}
