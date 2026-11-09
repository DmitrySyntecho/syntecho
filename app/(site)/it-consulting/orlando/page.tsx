import type { Metadata } from 'next'
import { ITConsultingPage } from '@/components/it-consulting/it-consulting-page'
import { itConsultingCityPages } from '@/lib/it-consulting-document-content'

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/orlando',
  },
  title: 'IT Consulting Company in Orlando, FL | Syntecho',
  description:
    'IT consulting in Orlando for hospitality, tourism, and simulation teams planning systems, architecture, and digital transformation across Central Florida.',
  keywords: 'it consulting Orlando, it consulting FL, software development Orlando',
  openGraph: {
    title: 'IT Consulting Company in Orlando | Syntecho',
    description:
      'IT consulting in Orlando for hospitality, tourism, and simulation teams planning systems, architecture, and digital transformation across Central Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/orlando',
  },
}

export default function ITConsultingOrlandoPage() {
  return (
    <main>
      <ITConsultingPage config={itConsultingCityPages.orlando} />
    </main>
  )
}
