import type { Metadata } from 'next'
import { ogImage } from '@/lib/og'

export const metadata: Metadata = {
  alternates: {
    canonical: '/for-consulting-firms',
  },
  title: 'Partner With Syntecho - Consulting Firm Partnerships',
  description: 'White-label software engineering and AI automation services for consulting firms. Expand service offerings, deepen client relationships, and grow recurring revenue.',
  keywords: 'consulting firm partnerships, white-label software, software engineering partner, AI automation partner, business services',
  openGraph: {
    title: 'For Consulting Firms - Syntecho',
    description: 'Partnership opportunities for consulting firms to expand service offerings',
    type: 'website',
    images: ogImage('For Consulting Firms', '/for-consulting-firms'),
  },
}

export default function ForConsultingFirmsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
