import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationCityPages } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/west-palm-beach',
  },
  title: 'Cloud Migration Company in West Palm Beach | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in West Palm Beach, ensuring secure and efficient transitions to AWS, Azure, and Google...",
  keywords:
    'cloud migration West Palm Beach, cloud migration South Florida, cloud migration Boca Raton, cloud migration Fort Lauderdale',
  openGraph: {
    images: ogImage('Cloud Migration Company in West Palm Beach | Syntecho', '/cloud-migration/west-palm-beach'),
    title: 'Cloud Migration Company in West Palm Beach | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/west-palm-beach',
  },
}

export default function CloudMigrationWestPalmBeachPage() {
  return (
    <main>
      <CloudMigrationPage config={cloudMigrationCityPages['west-palm-beach']} />
    </main>
  )
}
