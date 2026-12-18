import type { Metadata, Viewport } from 'next'
import { CardClient } from './card-client'
import { ogImage } from '@/lib/og'
import './techgap.css'

export const metadata: Metadata = {
  openGraph: {
    title: 'Syntecho',
    description: 'Save my contact — then see what your business is still doing by hand. A free business scan from Syntecho.',
    url: '/techgap',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Syntecho', '/techgap'),
  },
  title: 'Syntecho',
  description:
    'Save my contact — then see what your business is still doing by hand. A free business scan from Syntecho.',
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

export default function TechGapCardPage() {
  return <CardClient />
}
