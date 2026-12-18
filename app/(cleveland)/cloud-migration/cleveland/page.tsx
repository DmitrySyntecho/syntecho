import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationCityPages } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
const faqs = cloudMigrationCityPages.cleveland.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/cleveland',
  },
  title: 'Cloud Migration Company in Cleveland | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Cleveland, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  openGraph: {
    images: ogImage('Cloud Migration Company in Cleveland | Syntecho', '/cloud-migration/cleveland'),
    title: 'Cloud Migration Company in Cleveland | Syntecho',
    description:
      "Elevate your infrastructure with Syntecho's cloud migration services in Cleveland, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/cleveland',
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

export default function CloudMigrationClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CloudMigrationPage config={cloudMigrationCityPages.cleveland} />
    </main>
  )
}
