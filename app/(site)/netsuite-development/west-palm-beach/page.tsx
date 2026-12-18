import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import { netsuiteCityPages } from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/west-palm-beach',
  },
  title: 'NetSuite Development Services in West Palm Beach | Syntecho',
  description: "Unlock the full potential of NetSuite with Syntecho's services in West Palm Beach, Florida. We configure and optimize your NetSuite ERP for peak business...",
  keywords: 'netsuite development services in west palm beach, netsuite development services in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('NetSuite Development Services in West Palm Beach | Syntecho', '/netsuite-development/west-palm-beach'),
    title: 'NetSuite Development Services in West Palm Beach | Syntecho',
    description: 'Syntecho provides expert NetSuite development services including custom modules, integrations, and NetSuite ERP implementation Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/west-palm-beach',
  },
}

export default function NetsuiteDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <NetSuiteDevelopmentPage config={netsuiteCityPages['west-palm-beach']} />
    </main>
  )
}
