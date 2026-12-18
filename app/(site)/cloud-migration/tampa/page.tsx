import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationCityPages } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/tampa',
  },
  title: 'Cloud Migration Company in Tampa | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Tampa, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  keywords: 'cloud migration Tampa, cloud migration FL, software development Tampa',
  openGraph: {
    images: ogImage('Cloud Migration Company in Tampa | Syntecho', '/cloud-migration/tampa'),
    title: 'Cloud Migration Company in Tampa | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/tampa',
  },
}

export default function CloudMigrationTampaPage() {
  return (
    <main>
      <CloudMigrationPage config={cloudMigrationCityPages.tampa} />
    </main>
  )
}
