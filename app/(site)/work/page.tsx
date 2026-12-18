import type { Metadata } from 'next'
import { WorkPageClient } from './work-page-client'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Our Works | Custom Software Case Studies | Syntecho',
    description: "Explore Syntecho's portfolio of custom software development, ERP integrations, and IT consulting case studies.",
    url: '/work',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Our Works | Custom Software Case Studies | Syntecho', '/work'),
  },
  title: 'Our Works | Custom Software Case Studies | Syntecho',
  description: "Explore Syntecho's portfolio of custom software development, ERP integrations, and IT consulting case studies.",
}

export default function WorkPage() {
  return <WorkPageClient />
}
