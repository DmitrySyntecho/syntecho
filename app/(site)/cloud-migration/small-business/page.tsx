import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import {
  cloudMigrationSmallBusinessFaqs,
  cloudMigrationSmallBusinessPageConfig,
} from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/small-business',
  },
  title: 'Cloud Migration Services for Small Business in USA | Syntecho',
  description:
    'Cloud migration services for small businesses. We safely move your data and applications to the cloud with minimal downtime and maximum security.',
  openGraph: {
    images: ogImage('Cloud Migration Services for Small Business in USA | Syntecho', '/cloud-migration/small-business'),
    title: 'Cloud Migration Services for Small Business in USA | Syntecho',
    description:
      'Cloud migration services for small businesses. We safely move your data and applications to the cloud with minimal downtime and maximum security.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: cloudMigrationSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function CloudMigrationSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CloudMigrationPage config={cloudMigrationSmallBusinessPageConfig} />
    </main>
  )
}
