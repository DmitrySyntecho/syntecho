import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import { netsuiteCityPages } from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/raleigh',
  },
  title: 'NetSuite Development Services in Raleigh | Syntecho',
  description: "Unlock the full potential of NetSuite with Syntecho's services in Raleigh, North Carolina. We configure and optimize your NetSuite ERP for peak business...",
  keywords: 'netsuite development services in raleigh, netsuite development services in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('NetSuite Development Services in Raleigh | Syntecho', '/netsuite-development/raleigh'),
    title: 'NetSuite Development Services in Raleigh | Syntecho',
    description: 'Syntecho provides expert NetSuite development services including custom modules, integrations, and NetSuite ERP Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/raleigh',
  },
}

export default function NetsuiteDevelopmentRaleighPage() {
  return (
    <main>
      <NetSuiteDevelopmentPage config={netsuiteCityPages.raleigh} />
    </main>
  )
}
