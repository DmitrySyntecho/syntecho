import type { Metadata } from 'next'
import { MobileAppDevelopmentPage } from '@/components/mobile-app/mobile-app-development-page'
import { mobileAppDevelopmentCityPages } from '@/lib/mobile-app-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/nashville',
  },
  title: 'Mobile App Development Company in Nashville, TN| Syntecho',
  description:
    'Partner with a leading mobile app development company in Nashville, Tennessee. We specialize in creating exceptional iOS and Android experiences that drive...',
  keywords:
    'mobile app development Nashville, app development Tennessee, iOS Android Nashville, software development Nashville',
  openGraph: {
    images: ogImage('Mobile App Development Company in Nashville | Syntecho', '/mobile-app-development/nashville'),
    title: 'Mobile App Development Company in Nashville | Syntecho',
    description:
      'Syntecho is a trusted mobile app development company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/nashville',
  },
}

export default function MobileAppDevelopmentNashvillePage() {
  return (
    <main>
      <MobileAppDevelopmentPage config={mobileAppDevelopmentCityPages.nashville} />
    </main>
  )
}
