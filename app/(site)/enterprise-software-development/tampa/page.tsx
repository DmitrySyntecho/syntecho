import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentPage } from '@/components/enterprise-software-development/enterprise-software-development-page'
import { enterpriseSoftwareDevelopmentCityPages } from '@/lib/enterprise-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/tampa',
  },
  title: 'Enterprise Software Development Company in Tampa | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Tampa, specializing in custom software solutions.',
  keywords: 'enterprise software development Tampa, enterprise software development FL, software development Tampa',
  openGraph: {
    images: ogImage('Enterprise Software Development Company in Tampa | Syntecho', '/enterprise-software-development/tampa'),
    title: 'Enterprise Software Development Company in Tampa | Syntecho',
    description:
      'Syntecho provides enterprise software development in Tampa, FL. Serving finance, cybersecurity, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/tampa/',
  },
}

export default function EnterpriseSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <EnterpriseSoftwareDevelopmentPage config={enterpriseSoftwareDevelopmentCityPages.tampa} />
    </main>
  )
}
