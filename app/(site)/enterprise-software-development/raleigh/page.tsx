import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentPage } from '@/components/enterprise-software-development/enterprise-software-development-page'
import { enterpriseSoftwareDevelopmentCityPages } from '@/lib/enterprise-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/raleigh',
  },
  title: 'Enterprise Software Development Company in Raleigh | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Raleigh, specializing in custom software solutions.',
  keywords:
    'enterprise software development Raleigh, enterprise software North Carolina, enterprise technology Raleigh, software development Raleigh',
  openGraph: {
    images: ogImage('Enterprise Software Development in Raleigh | Syntecho', '/enterprise-software-development/raleigh'),
    title: 'Enterprise Software Development in Raleigh | Syntecho',
    description:
      'Syntecho provides enterprise software development in Raleigh, NC. Serving biotech, research, and enterprise technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/raleigh/',
  },
}

export default function EnterpriseSoftwareDevelopmentRaleighPage() {
  return (
    <main>
      <EnterpriseSoftwareDevelopmentPage config={enterpriseSoftwareDevelopmentCityPages.raleigh} />
    </main>
  )
}
