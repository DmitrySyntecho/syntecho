import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationCityPages } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/raleigh',
  },
  title: 'Cloud Migration Company in Raleigh | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Raleigh, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  keywords:
    'cloud migration Raleigh, cloud adoption North Carolina, AWS migration Raleigh, software development Raleigh',
  openGraph: {
    images: ogImage('Cloud Migration Company in Raleigh | Syntecho', '/cloud-migration/raleigh'),
    title: 'Cloud Migration Company in Raleigh | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/raleigh',
  },
}

export default function CloudMigrationRaleighPage() {
  return (
    <main>
      <CloudMigrationPage config={cloudMigrationCityPages.raleigh} />
    </main>
  )
}
