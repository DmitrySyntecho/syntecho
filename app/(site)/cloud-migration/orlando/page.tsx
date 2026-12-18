import type { Metadata } from 'next'
import { CloudMigrationPage } from '@/components/cloud-migration/cloud-migration-page'
import { cloudMigrationCityPages } from '@/lib/cloud-migration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/orlando',
  },
  title: 'Cloud Migration Company in Orlando | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Orlando, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  keywords: 'cloud migration Orlando, cloud migration FL, software development Orlando',
  openGraph: {
    images: ogImage('Cloud Migration Company in Orlando | Syntecho', '/cloud-migration/orlando'),
    title: 'Cloud Migration Company in Orlando | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/orlando',
  },
}

export default function CloudMigrationOrlandoPage() {
  return (
    <main>
      <CloudMigrationPage config={cloudMigrationCityPages.orlando} />
    </main>
  )
}
