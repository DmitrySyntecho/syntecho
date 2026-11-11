import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentPage } from '@/components/enterprise-software-development/enterprise-software-development-page'
import { enterpriseSoftwareDevelopmentCityPages } from '@/lib/enterprise-software-development-document-content'

export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/west-palm-beach',
  },
  title: 'Enterprise Software Development Company in West Palm Beach | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in West Palm Beach, specializing in custom software solutions.',
  keywords:
    'enterprise software development West Palm Beach, enterprise software development South Florida, enterprise software development Boca Raton, enterprise software development Fort Lauderdale',
  openGraph: {
    title: 'Enterprise SW Dev Company in West Palm Beach | Syntecho',
    description:
      'Syntecho provides enterprise software development in West Palm Beach, FL. Serving healthcare, finance, and real estate businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/west-palm-beach/',
  },
}

export default function EnterpriseSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <EnterpriseSoftwareDevelopmentPage config={enterpriseSoftwareDevelopmentCityPages['west-palm-beach']} />
    </main>
  )
}
