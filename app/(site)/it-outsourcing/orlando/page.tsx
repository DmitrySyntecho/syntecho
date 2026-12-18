import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import { itOutsourcingCityPages } from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/orlando',
  },
  title: 'IT Outsourcing Company in Orlando | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Orlando, Florida. Partner with dedicated teams and managed IT support to drive business...",
  keywords: 'it outsourcing Orlando, it outsourcing FL, software development Orlando',
  openGraph: {
    images: ogImage('IT Outsourcing Company in Orlando | Syntecho', '/it-outsourcing/orlando'),
    title: 'IT Outsourcing Company in Orlando | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/orlando',
  },
}

export default function ITOutsourcingOrlandoPage() {
  return (
    <main>
      <ITOutsourcingPage config={itOutsourcingCityPages.orlando} />
    </main>
  )
}
