import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import { itOutsourcingCityPages } from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/tampa',
  },
  title: 'IT Outsourcing Company in Tampa | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Tampa, Florida. Partner with dedicated teams and managed IT support to drive business...",
  keywords: 'it outsourcing Tampa, it outsourcing FL, software development Tampa',
  openGraph: {
    images: ogImage('IT Outsourcing Company in Tampa | Syntecho', '/it-outsourcing/tampa'),
    title: 'IT Outsourcing Company in Tampa | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/tampa',
  },
}

export default function ITOutsourcingTampaPage() {
  return (
    <main>
      <ITOutsourcingPage config={itOutsourcingCityPages.tampa} />
    </main>
  )
}
