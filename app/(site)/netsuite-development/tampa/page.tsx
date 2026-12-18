import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import { netsuiteCityPages } from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/tampa',
  },
  title: 'NetSuite Development Services in Tampa | Syntecho',
  description: "Unlock the full potential of NetSuite with Syntecho's services in Tampa, Florida. We configure and optimize your NetSuite ERP for peak business performance.",
  keywords: 'netsuite development services in tampa, netsuite development services in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('NetSuite Development Services in Tampa | Syntecho', '/netsuite-development/tampa'),
    title: 'NetSuite Development Services in Tampa | Syntecho',
    description: 'Syntecho provides expert NetSuite development services including custom modules, integrations, and NetSuite ERP implementation for growi Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/tampa',
  },
}

export default function NetsuiteDevelopmentTampaPage() {
  return (
    <main>
      <NetSuiteDevelopmentPage config={netsuiteCityPages.tampa} />
    </main>
  )
}
