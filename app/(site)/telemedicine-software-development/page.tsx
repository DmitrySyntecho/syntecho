import type { Metadata } from 'next'
import { CheckCircle2, Video, Users, Zap, Shield, TrendingUp } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/telemedicine-software-development',
  },
  title: 'Telemedicine Software Development Company in USA | Syntecho',
  description: 'Partner with Syntecho for telemedicine software development in the USA. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for providers.',
  keywords: 'telemedicine software development, telehealth platform, remote care software, virtual healthcare',
  openGraph: {
    images: ogImage('Telemedicine Software Development Company in USA | Syntecho', '/telemedicine-software-development'),
    title: 'Telemedicine Software Development Company in USA | Syntecho',
    description: 'Partner with Syntecho for telemedicine software development in the USA. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for providers.',
    type: 'website',
  },
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/telemedicine-software-development/chicago' },
  { name: 'Cleveland', href: '/telemedicine-software-development/cleveland' },
  { name: 'Dallas', href: '/telemedicine-software-development/dallas' },
  { name: 'Houston', href: '/telemedicine-software-development/houston' },
  { name: 'New York', href: '/telemedicine-software-development/new-york' },
  { name: 'Nashville', href: '/telemedicine-software-development/nashville' },
  { name: 'Orlando', href: '/telemedicine-software-development/orlando' },
  { name: 'Raleigh', href: '/telemedicine-software-development/raleigh' },
  { name: 'Tampa', href: '/telemedicine-software-development/tampa' },
  { name: 'West Palm Beach', href: '/telemedicine-software-development/west-palm-beach' },
]

const relatedServices: RelatedItem[] = [
  { title: 'Healthcare Software Development', description: 'We build HIPAA-compliant digital health solutions — from patient portals to clinical workflow tools — tailored to healthcare providers of all sizes.', href: '/healthcare-software-development/' },
  { title: 'EHR Software Development', description: 'We develop and integrate electronic health record systems that streamline clinical documentation, data sharing, and regulatory compliance.', href: '/ehr-software-development/' },
  { title: 'Cloud Migration', description: 'We migrate healthcare applications to secure, scalable cloud infrastructure while maintaining strict data privacy and uptime requirements.', href: '/cloud-migration/' },
]

export default function TelemedicineSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Telemedicine Software Development Company in United States"
        description="Syntecho builds HIPAA-compliant telemedicine platforms that enable secure video consultations, patient monitoring, and remote healthcare delivery."
        bullets={['HIPAA-compliant video consultations and patient portals', 'Appointment scheduling and automated reminders', 'EHR integration and secure medical record access', 'Prescription management and e-prescribing workflows']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="health"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our telemedicine software development coverage across key U.S. markets"
      />
    </main>
  )
}
