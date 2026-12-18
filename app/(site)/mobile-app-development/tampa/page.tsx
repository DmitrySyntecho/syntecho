import type { Metadata } from 'next'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentCityPages } from '@/lib/mobile-app-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/tampa',
  },
  title: 'Mobile App Development Company in Tampa, FL| Syntecho',
  description:
    'Partner with a leading mobile app development company in Tampa, Florida. We specialize in creating exceptional iOS and Android experiences that drive results.',
  keywords: 'mobile app development Tampa, mobile app development FL, software development Tampa',
  openGraph: {
    images: ogImage('Mobile App Development Company in Tampa | Syntecho', '/mobile-app-development/tampa'),
    title: 'Mobile App Development Company in Tampa | Syntecho',
    description:
      'Syntecho is a trusted mobile app development company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/tampa',
  },
}

export default function MobileAppDevelopmentTampaPage() {
  return (
    <main>
      <MobileAppDevelopmentPage config={mobileAppDevelopmentCityPages.tampa} />
    </main>
  )
}
