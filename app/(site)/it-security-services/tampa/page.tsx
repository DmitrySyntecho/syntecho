import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import { itSecurityServicesCityPages } from '@/lib/it-security-services-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/tampa',
  },
  title: 'IT Security Solutions & Services in Tampa, FL| Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Tampa, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords: 'it security services Tampa, it security services FL, software development Tampa',
  openGraph: {
    images: ogImage('IT Security Services Company in Tampa | Syntecho', '/it-security-services/tampa'),
    title: 'IT Security Services Company in Tampa | Syntecho',
    description:
      'Syntecho provides it security services in Tampa, FL. Serving finance, cybersecurity, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/it-security-services/tampa/',
  },
}

export default function ITSecurityServicesTampaPage() {
  return (
    <main>
      <ITSecurityServicesPage config={itSecurityServicesCityPages.tampa} />
    </main>
  )
}
