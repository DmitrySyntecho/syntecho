import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import { itOutsourcingCityPages } from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/west-palm-beach',
  },
  title: 'IT Outsourcing Company in West Palm Beach | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in West Palm Beach, Florida. Partner with dedicated teams and managed IT support to drive...",
  keywords:
    'it outsourcing West Palm Beach, it outsourcing South Florida, it outsourcing Boca Raton, it outsourcing Fort Lauderdale',
  openGraph: {
    images: ogImage('IT Outsourcing Company in West Palm Beach | Syntecho', '/it-outsourcing/west-palm-beach'),
    title: 'IT Outsourcing Company in West Palm Beach | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/west-palm-beach',
  },
}

export default function ItOutsourcingWestPalmBeachPage() {
  return (
    <main>
      <ITOutsourcingPage config={itOutsourcingCityPages['west-palm-beach']} />
    </main>
  )
}
