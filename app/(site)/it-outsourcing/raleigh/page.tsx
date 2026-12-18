import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import { itOutsourcingCityPages } from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/raleigh',
  },
  title: 'IT Outsourcing Company in Raleigh | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Raleigh, North Carolina. Partner with dedicated teams and managed IT support to drive...",
  keywords:
    'IT outsourcing Raleigh, technology outsourcing North Carolina, software outsourcing Raleigh, software development Raleigh',
  openGraph: {
    images: ogImage('IT Outsourcing Company in Raleigh | Syntecho', '/it-outsourcing/raleigh'),
    title: 'IT Outsourcing Company in Raleigh | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/raleigh',
  },
}

export default function ItOutsourcingRaleighPage() {
  return (
    <main>
      <ITOutsourcingPage config={itOutsourcingCityPages.raleigh} />
    </main>
  )
}
