import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentPage } from '@/components/enterprise-software-development/enterprise-software-development-page'
import { enterpriseSoftwareDevelopmentCityPages } from '@/lib/enterprise-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/orlando',
  },
  title: 'Enterprise Software Development Company in Orlando | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Orlando, specializing in custom software solutions.',
  keywords: 'enterprise software development Orlando, enterprise software development FL, software development Orlando',
  openGraph: {
    images: ogImage('Enterprise Software Development in Orlando | Syntecho', '/enterprise-software-development/orlando'),
    title: 'Enterprise Software Development in Orlando | Syntecho',
    description:
      'Syntecho provides enterprise software development in Orlando, FL. Serving tourism, hospitality, and simulation technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/orlando/',
  },
}

export default function EnterpriseSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <EnterpriseSoftwareDevelopmentPage config={enterpriseSoftwareDevelopmentCityPages.orlando} />
    </main>
  )
}
