import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentPage } from '@/components/enterprise-software-development/enterprise-software-development-page'
import { enterpriseSoftwareDevelopmentCityPages } from '@/lib/enterprise-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/nashville',
  },
  title: 'Enterprise Software Development Company in Nashville | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Nashville, specializing in custom software solutions.',
  keywords:
    'enterprise software development Nashville, enterprise software Tennessee, enterprise technology Nashville, software development Nashville',
  openGraph: {
    images: ogImage('Enterprise Software Development in Nashville | Syntecho', '/enterprise-software-development/nashville'),
    title: 'Enterprise Software Development in Nashville | Syntecho',
    description:
      'Syntecho provides enterprise software development in Nashville, TN. Serving healthcare IT, music tech, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/nashville/',
  },
}

export default function EnterpriseSoftwareDevelopmentNashvillePage() {
  return (
    <main>
      <EnterpriseSoftwareDevelopmentPage config={enterpriseSoftwareDevelopmentCityPages.nashville} />
    </main>
  )
}
