import { RdHero } from '@/components/redesign/home/hero'
import { RdVideoBlock } from '@/components/redesign/home/video-block'
import { RdTestimonials } from '@/components/redesign/home/testimonials'
import { ClientLogoBanner } from '@/components/client-logo-banner'
import { RdIntegrations } from '@/components/redesign/home/integrations'
import { RdProblem } from '@/components/redesign/home/problem'
import { RdSolution } from '@/components/redesign/home/solution'
import { RdServices } from '@/components/redesign/home/services'
import { RdIndustries } from '@/components/redesign/home/industries'
import { RdProcess } from '@/components/redesign/home/process'
import { RdFaq } from '@/components/redesign/home/faq'
import { RdCta } from '@/components/redesign/home/cta'
import { PointerLight } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata = {
  title: { absolute: 'Custom Software Development Company in USA | Syntecho' },
  description:
    'Discover a leading software development company in USA, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
  keywords:
    'custom software development company, software development company, custom software development, software development services, software development agency',
  alternates: {
    canonical: 'https://www.syntecho.com',
  },
  openGraph: {
    images: ogImage('Custom Software Development Company in USA | Syntecho', '/'),
    title: 'Custom Software Development Company in USA | Syntecho',
    description:
      'Discover a leading software development company in USA, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com',
  },
}

export default function HomePage() {
  return (
    <div className="rd">
      <PointerLight />
      <RdHero />
      <RdTestimonials />
      <ClientLogoBanner />
      <RdIntegrations />
      <RdProblem />
      <RdSolution />
      <RdServices />
      <RdIndustries />
      <RdProcess />
      <RdVideoBlock />
      <RdFaq />
      <RdCta />
    </div>
  )
}
