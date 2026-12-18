import type { Metadata, Viewport } from 'next'
import { TechGapClient } from '../techgap-client'
import { ogImage } from '@/lib/og'
import '../techgap.css'

export const metadata: Metadata = {
  openGraph: {
    title: 'Business Scan | Syntecho',
    description: 'Answer a few questions and we\u2019ll map the manual work, disconnected systems, and what it costs you every month \u2014 free report in your inbox within one business day.',
    url: '/techgap/scan',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Business Scan | Syntecho', '/techgap/scan'),
  },
  title: 'Business Scan | Syntecho',
  description:
    'Answer a few questions and we\u2019ll map the manual work, disconnected systems, and what it costs you every month \u2014 free report in your inbox within one business day.',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: undefined },
}

export const viewport: Viewport = {
  themeColor: '#06070a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function TechGapScanPage() {
  return <TechGapClient />
}
