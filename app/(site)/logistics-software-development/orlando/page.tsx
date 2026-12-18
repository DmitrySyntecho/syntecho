import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentPage } from '@/components/logistics-software-development/logistics-software-development-page'
import { logisticsSoftwareDevelopmentCityPages } from '@/lib/logistics-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/orlando',
  },
  title: 'Logistics Software Development Company in Orlando | Syntecho',
  description: 'Transform your logistics operations with Syntecho, a premier software development company in Orlando, specializing in tailored solutions for your business...',
  keywords: 'logistics software development company in orlando, logistics software development company in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Logistics Software Development Company in Orlando | Syntecho', '/logistics-software-development/orlando'),
    title: 'Logistics Software Development Company in Orlando | Syntecho',
    description: 'Syntecho is a leading logistics software development company offering custom fleet management, route optimization, and supply chain so Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/orlando',
  },
}

export default function LogisticsSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <LogisticsSoftwareDevelopmentPage config={logisticsSoftwareDevelopmentCityPages.orlando} />
    </main>
  )
}
