import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import { netsuiteCityPages } from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/orlando',
  },
  title: 'NetSuite Development Services in Orlando | Syntecho',
  description: "Unlock the full potential of NetSuite with Syntecho's services in Orlando, Florida. We configure and optimize your NetSuite ERP for peak business performance.",
  keywords: 'netsuite development services in orlando, netsuite development services in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('NetSuite Development Services in Orlando | Syntecho', '/netsuite-development/orlando'),
    title: 'NetSuite Development Services in Orlando | Syntecho',
    description: 'Syntecho provides expert NetSuite development services including custom modules, integrations, and NetSuite ERP implementation for gro Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/orlando',
  },
}

export default function NetsuiteDevelopmentOrlandoPage() {
  return (
    <main>
      <NetSuiteDevelopmentPage config={netsuiteCityPages.orlando} />
    </main>
  )
}
