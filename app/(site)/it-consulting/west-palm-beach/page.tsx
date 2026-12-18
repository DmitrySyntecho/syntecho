import type { Metadata } from 'next'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingCityPages } from '@/lib/it-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/west-palm-beach',
  },
  title: 'IT Consulting Company in West Palm Beach, FL | Syntecho',
  description:
    'IT consulting in West Palm Beach for healthcare, finance, and real estate firms needing practical roadmaps, cloud planning, and vendor advice.',
  keywords:
    'it consulting West Palm Beach, it consulting South Florida, it consulting Boca Raton, it consulting Fort Lauderdale',
  openGraph: {
    images: ogImage('IT Consulting Company in West Palm Beach | Syntecho', '/it-consulting/west-palm-beach'),
    title: 'IT Consulting Company in West Palm Beach | Syntecho',
    description:
      'IT consulting in West Palm Beach for healthcare, finance, and real estate firms needing practical roadmaps, cloud planning, and vendor advice.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/west-palm-beach',
  },
}

export default function ItConsultingWestPalmBeachPage() {
  return (
    <main>
      <ITConsultingPage config={itConsultingCityPages['west-palm-beach']} />
    </main>
  )
}
