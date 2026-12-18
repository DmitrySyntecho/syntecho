import type { Metadata } from 'next'
import { AreasWeServe } from '@/components/areas-we-serve'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationMainFaqs, cloudMigrationMainPageConfig } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration',
  },
  title: 'Cloud Migration Company in USA | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in the USA, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  openGraph: {
    images: ogImage('Cloud Migration Company in USA | Syntecho', '/cloud-migration'),
    title: 'Cloud Migration Company in USA | Syntecho',
    description:
      "Elevate your infrastructure with Syntecho's cloud migration services in the USA, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: cloudMigrationMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/cloud-migration/chicago' },
  { name: 'Cleveland', href: '/cloud-migration/cleveland' },
  { name: 'Dallas', href: '/cloud-migration/dallas' },
  { name: 'Houston', href: '/cloud-migration/houston' },
  { name: 'New York', href: '/cloud-migration/new-york' },
  { name: 'Nashville', href: '/cloud-migration/nashville' },
  { name: 'Orlando', href: '/cloud-migration/orlando' },
  { name: 'Raleigh', href: '/cloud-migration/raleigh' },
  { name: 'Tampa', href: '/cloud-migration/tampa' },
  { name: 'West Palm Beach', href: '/cloud-migration/west-palm-beach' },
]

export default function CloudMigrationMainPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CloudMigrationPage config={cloudMigrationMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our cloud migration coverage across key U.S. markets"
      />
    </main>
  )
}
