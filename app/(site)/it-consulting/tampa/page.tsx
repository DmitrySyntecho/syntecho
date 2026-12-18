import type { Metadata } from 'next'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingCityPages } from '@/lib/it-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/tampa',
  },
  title: 'IT Consulting Company in Tampa, FL | Syntecho',
  description:
    'IT consulting in Tampa for finance, cybersecurity, and logistics firms needing clear technology strategy, vendor selection, and compliance planning.',
  keywords: 'it consulting Tampa, it consulting FL, software development Tampa',
  openGraph: {
    images: ogImage('IT Consulting Company in Tampa | Syntecho', '/it-consulting/tampa'),
    title: 'IT Consulting Company in Tampa | Syntecho',
    description:
      'IT consulting in Tampa for finance, cybersecurity, and logistics firms needing clear technology strategy, vendor selection, and compliance planning.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/tampa',
  },
}

export default function ITConsultingTampaPage() {
  return (
    <main>
      <ITConsultingPage config={itConsultingCityPages.tampa} />
    </main>
  )
}
