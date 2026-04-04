import type { Metadata } from 'next'
import { CheckCircle2, Video, Users, Zap, Shield, TrendingUp } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/telemedicine-software-development',
  },
  title: 'Telemedicine Software Development | Syntecho',
  description: 'Syntecho is a trusted telemedicine software development company helping healthcare providers build custom telehealth platforms and remote care solutions.',
  keywords: 'telemedicine software development, telehealth platform, remote care software, virtual healthcare',
  openGraph: {
    title: 'Telemedicine Software Development Company | Syntecho',
    description: 'Syntecho is a trusted telemedicine software development company helping healthcare providers build custom telehealth platforms and remote care solutions.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'Healthcare Software Development', description: 'Syntecho is a trusted telemedicine software development company helping healthcare providers build custom telehealth platforms and remote care solutions.', href: '/healthcare-software-development/' },
  { title: 'EHR Software Development', description: 'Syntecho is a trusted telemedicine software development company helping healthcare providers build custom telehealth platforms and remote care solutions.', href: '/ehr-software-development/' },
  { title: 'Cloud Migration', description: 'Syntecho is a trusted telemedicine software development company helping healthcare providers build custom telehealth platforms and remote care solutions.', href: '/cloud-migration/' },
]

export default function TelemedicineSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Telemedicine Software Development Company for Remote Patient Care"
        description="Syntecho builds HIPAA-compliant telemedicine platforms that enable secure video consultations, patient monitoring, and remote healthcare delivery."
        bullets={['HIPAA-compliant video consultations and patient portals', 'Appointment scheduling and automated reminders', 'EHR integration and secure medical record access', 'Prescription management and e-prescribing workflows']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="health"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
