import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import { itSecurityServicesCityPages } from '@/lib/it-security-services-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/nashville',
  },
  title: 'IT Security Solutions & Services in Nashville, TN| Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Nashville, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords:
    'IT security services Nashville, cybersecurity Tennessee, information security Nashville, software development Nashville',
  openGraph: {
    images: ogImage('IT Security Services Company in Nashville | Syntecho', '/it-security-services/nashville'),
    title: 'IT Security Services Company in Nashville | Syntecho',
    description:
      'Syntecho provides it security services in Nashville, TN. Serving healthcare IT, music tech, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/it-security-services/nashville/',
  },
}

export default function ItSecurityServicesNashvillePage() {
  return (
    <main>
      <ITSecurityServicesPage config={itSecurityServicesCityPages.nashville} />
    </main>
  )
}
