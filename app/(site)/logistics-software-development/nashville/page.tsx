import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentPage } from '@/components/logistics-software-development/logistics-software-development-page'
import { logisticsSoftwareDevelopmentCityPages } from '@/lib/logistics-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/nashville',
  },
  title: 'Logistics Software Development Company in Nashville | Syntecho',
  description: 'Transform your logistics operations with Syntecho, a premier software development company in Nashville, specializing in tailored solutions for your business...',
  keywords: 'logistics software development compa in nashville, logistics software development compa in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Logistics Software Development Compa in Nashville | Syntecho', '/logistics-software-development/nashville'),
    title: 'Logistics Software Development Compa in Nashville | Syntecho',
    description: 'Syntecho is a leading logistics software development company offering custom fleet management, route optimization, and supply chai Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/nashville',
  },
}

export default function LogisticsSoftwareDevelopmentNashvillePage() {
  return (
    <main>
      <LogisticsSoftwareDevelopmentPage config={logisticsSoftwareDevelopmentCityPages.nashville} />
    </main>
  )
}
