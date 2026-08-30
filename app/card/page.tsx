import type { Metadata, Viewport } from 'next'
import { ConferenceCard } from './conference-card'
import './card.css'

export const metadata: Metadata = {
  title: 'Igor Ulasenka · Syntecho',
  description: 'Save my contact and text me — Syntecho. We close the technology gap.',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
}

export const viewport: Viewport = {
  themeColor: '#08080b',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function ConferenceCardPage() {
  return <ConferenceCard />
}
