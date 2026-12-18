import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import { itOutsourcingCityPages } from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/nashville',
  },
  title: 'IT Outsourcing Company in Nashville | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Nashville, Tennessee. Partner with dedicated teams and managed IT support to drive...",
  keywords:
    'IT outsourcing Nashville, technology outsourcing Tennessee, software outsourcing Nashville, software development Nashville',
  openGraph: {
    images: ogImage('IT Outsourcing Company in Nashville | Syntecho', '/it-outsourcing/nashville'),
    title: 'IT Outsourcing Company in Nashville | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/nashville',
  },
}

export default function ItOutsourcingNashvillePage() {
  return (
    <main>
      <ITOutsourcingPage config={itOutsourcingCityPages.nashville} />
    </main>
  )
}
