import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import { itSecurityServicesCityPages } from '@/lib/it-security-services-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/west-palm-beach',
  },
  title: 'IT Security Solutions & Services in West Palm Beach, FL| Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in West Palm Beach, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords:
    'it security services West Palm Beach, it security services South Florida, it security services Boca Raton, it security services Fort Lauderdale',
  openGraph: {
    images: ogImage('IT Security Services Company in West Palm Beach | Syntecho', '/it-security-services/west-palm-beach'),
    title: 'IT Security Services Company in West Palm Beach | Syntecho',
    description:
      'Syntecho provides it security services in West Palm Beach, FL. Serving healthcare, finance, and real estate businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/it-security-services/west-palm-beach/',
  },
}

export default function ItSecurityServicesWestPalmBeachPage() {
  return (
    <main>
      <ITSecurityServicesPage config={itSecurityServicesCityPages['west-palm-beach']} />
    </main>
  )
}
