import type { Metadata } from 'next'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingCityPages } from '@/lib/it-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/nashville',
  },
  title: 'IT Consulting Company in Nashville, TN | Syntecho',
  description:
    'IT consulting in Nashville for healthcare, music tech, and logistics teams needing practical roadmaps, cloud strategy, and vendor guidance that sticks.',
  keywords:
    'IT consulting Nashville, technology consulting Tennessee, IT strategy Nashville, software development Nashville',
  openGraph: {
    images: ogImage('IT Consulting Company in Nashville | Syntecho', '/it-consulting/nashville'),
    title: 'IT Consulting Company in Nashville | Syntecho',
    description:
      'IT consulting in Nashville for healthcare, music tech, and logistics teams needing practical roadmaps, cloud strategy, and vendor guidance that sticks.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/nashville',
  },
}

export default function ItConsultingNashvillePage() {
  return (
    <main>
      <ITConsultingPage config={itConsultingCityPages.nashville} />
    </main>
  )
}
