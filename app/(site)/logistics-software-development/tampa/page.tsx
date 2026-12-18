import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentPage } from '@/components/logistics-software-development/logistics-software-development-page'
import { logisticsSoftwareDevelopmentCityPages } from '@/lib/logistics-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/tampa',
  },
  title: 'Logistics Software Development Company in Tampa | Syntecho',
  description: 'Transform your logistics operations with Syntecho, a premier software development company in Tampa, specializing in tailored solutions for your business needs.',
  keywords: 'logistics software development company in tampa, logistics software development company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Logistics Software Development Company in Tampa | Syntecho', '/logistics-software-development/tampa'),
    title: 'Logistics Software Development Company in Tampa | Syntecho',
    description: 'Syntecho is a leading logistics software development company offering custom fleet management, route optimization, and supply chain software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/tampa',
  },
}

export default function LogisticsSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <LogisticsSoftwareDevelopmentPage config={logisticsSoftwareDevelopmentCityPages.tampa} />
    </main>
  )
}
