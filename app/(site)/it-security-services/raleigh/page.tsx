import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import { itSecurityServicesCityPages } from '@/lib/it-security-services-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/raleigh',
  },
  title: 'IT Security Solutions & Services in Raleigh, NC| Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Raleigh, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords:
    'IT security services Raleigh, cybersecurity North Carolina, information security Raleigh, software development Raleigh',
  openGraph: {
    images: ogImage('IT Security Services Company in Raleigh | Syntecho', '/it-security-services/raleigh'),
    title: 'IT Security Services Company in Raleigh | Syntecho',
    description:
      'Syntecho provides it security services in Raleigh, NC. Serving biotech, research, and enterprise technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/it-security-services/raleigh/',
  },
}

export default function ItSecurityServicesRaleighPage() {
  return (
    <main>
      <ITSecurityServicesPage config={itSecurityServicesCityPages.raleigh} />
    </main>
  )
}
