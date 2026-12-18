import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import { itSecurityServicesCityPages } from '@/lib/it-security-services-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/orlando',
  },
  title: 'IT Security Solutions & Services in Orlando, FL| Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Orlando, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords: 'it security services Orlando, it security services FL, software development Orlando',
  openGraph: {
    images: ogImage('IT Security Services Company in Orlando | Syntecho', '/it-security-services/orlando'),
    title: 'IT Security Services Company in Orlando | Syntecho',
    description:
      'Syntecho provides it security services in Orlando, FL. Serving tourism, hospitality, and simulation technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/it-security-services/orlando/',
  },
}

export default function ITSecurityServicesOrlandoPage() {
  return (
    <main>
      <ITSecurityServicesPage config={itSecurityServicesCityPages.orlando} />
    </main>
  )
}
