import type { Metadata } from 'next'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingCityPages } from '@/lib/it-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/raleigh',
  },
  title: 'IT Consulting Company in Raleigh, NC | Syntecho',
  description:
    'IT consulting in Raleigh for Research Triangle biotech, research, and SaaS teams needing technology roadmaps, architecture reviews, and clearer priorities.',
  keywords:
    'IT consulting Raleigh, technology consulting North Carolina, IT strategy Raleigh, software development Raleigh',
  openGraph: {
    images: ogImage('IT Consulting Company in Raleigh | Syntecho', '/it-consulting/raleigh'),
    title: 'IT Consulting Company in Raleigh | Syntecho',
    description:
      'IT consulting in Raleigh for Research Triangle biotech, research, and SaaS teams needing technology roadmaps, architecture reviews, and clearer priorities.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/raleigh',
  },
}

export default function ItConsultingRaleighPage() {
  return (
    <main>
      <ITConsultingPage config={itConsultingCityPages.raleigh} />
    </main>
  )
}
