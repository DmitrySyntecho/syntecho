import type { Metadata } from 'next'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentCityPages } from '@/lib/mobile-app-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/west-palm-beach',
  },
  title: 'Mobile App Development Company in West Palm Beach, FL| Syntecho',
  description:
    'Partner with a leading mobile app development company in West Palm Beach, Florida. We specialize in creating exceptional iOS and Android experiences that...',
  keywords:
    'mobile app development West Palm Beach, mobile app development South Florida, mobile app development Boca Raton, mobile app development Fort Lauderdale',
  openGraph: {
    images: ogImage('Mobile App Development Company in West Palm Beach | Syntecho', '/mobile-app-development/west-palm-beach'),
    title: 'Mobile App Development Company in West Palm Beach | Syntecho',
    description:
      'Syntecho is a trusted mobile app development company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/west-palm-beach',
  },
}

export default function MobileAppDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <MobileAppDevelopmentPage config={mobileAppDevelopmentCityPages['west-palm-beach']} />
    </main>
  )
}
