import type { Metadata, Viewport } from 'next'
import { TechGapClient } from '../techgap-client'
import '../techgap.css'

export const metadata: Metadata = {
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
