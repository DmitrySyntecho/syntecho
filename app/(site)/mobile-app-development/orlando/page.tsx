import type { Metadata } from 'next'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentCityPages } from '@/lib/mobile-app-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/orlando',
  },
  title: 'Mobile App Development Company in Orlando, FL| Syntecho',
  description:
    'Partner with a leading mobile app development company in Orlando, Florida. We specialize in creating exceptional iOS and Android experiences that drive results.',
  keywords: 'mobile app development Orlando, mobile app development FL, software development Orlando',
  openGraph: {
    images: ogImage('Mobile App Development Company in Orlando | Syntecho', '/mobile-app-development/orlando'),
    title: 'Mobile App Development Company in Orlando | Syntecho',
    description:
      'Syntecho is a trusted mobile app development company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/orlando',
  },
}

export default function MobileAppDevelopmentOrlandoPage() {
  return (
    <main>
      <MobileAppDevelopmentPage config={mobileAppDevelopmentCityPages.orlando} />
    </main>
  )
}
