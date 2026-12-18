import type { Metadata } from 'next'
import { NetSuiteDevelopmentPage } from '@/components/netsuite-development/netsuite-development-page'
import { netsuiteCityPages } from '@/lib/netsuite-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development/nashville',
  },
  title: 'NetSuite Development Services in Nashville | Syntecho',
  description: "Unlock the full potential of NetSuite with Syntecho's services in Nashville, Tennessee. We configure and optimize your NetSuite ERP for peak business...",
  keywords: 'netsuite development services in nashville, netsuite development services in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('NetSuite Development Services in Nashville | Syntecho', '/netsuite-development/nashville'),
    title: 'NetSuite Development Services in Nashville | Syntecho',
    description: 'Syntecho provides expert NetSuite development services including custom modules, integrations, and NetSuite ERP implementation for Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/netsuite-development/nashville',
  },
}

export default function NetsuiteDevelopmentNashvillePage() {
  return (
    <main>
      <NetSuiteDevelopmentPage config={netsuiteCityPages.nashville} />
    </main>
  )
}
