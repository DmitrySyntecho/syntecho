import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationCityPages } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/nashville',
  },
  title: 'Cloud Migration Company in Nashville | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Nashville, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  keywords:
    'cloud migration Nashville, cloud adoption Tennessee, AWS migration Nashville, software development Nashville',
  openGraph: {
    images: ogImage('Cloud Migration Company in Nashville | Syntecho', '/cloud-migration/nashville'),
    title: 'Cloud Migration Company in Nashville | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/nashville',
  },
}

export default function CloudMigrationNashvillePage() {
  return (
    <main>
      <CloudMigrationPage config={cloudMigrationCityPages.nashville} />
    </main>
  )
}
