import type { Metadata } from 'next'
import { CheckCircle2, Database, Users, Zap, Shield, TrendingUp } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ehr-software-development',
  },
  title: 'EHR Software Development Company | Syntecho',
  description: 'Syntecho builds custom EHR software development solutions for healthcare providers. Trusted EHR software development company with deep healthcare IT expertise.',
  keywords: 'EHR software development, EHR development company, electronic health records, EHR systems, healthcare software',
  openGraph: {
    images: ogImage('EHR Software Development Company | Custom EHR | Syntecho', '/ehr-software-development'),
    title: 'EHR Software Development Company | Custom EHR | Syntecho',
    description: 'Syntecho builds custom EHR software development solutions for healthcare providers. Trusted EHR software development company with deep healthcare IT expertise.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'Healthcare Software Development', description: 'End-to-end healthcare software built to streamline clinical operations, patient management, and care coordination across your organization.', href: '/healthcare-software-development/' },
  { title: 'Telemedicine Software Development', description: 'HIPAA-compliant virtual care platforms with video consultations, remote patient monitoring, and seamless EHR integration.', href: '/telemedicine-software-development/' },
  { title: 'Cloud Migration', description: 'Migrate legacy EHR and clinical data systems to secure, scalable cloud infrastructure while maintaining HIPAA compliance throughout.', href: '/cloud-migration/' },
]

export default function EHRSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="EHR Software Development Company for Seamless Clinical Records"
        description="Syntecho develops custom EHR systems that streamline clinical workflows, improve patient care coordination, and ensure regulatory compliance."
        bullets={['Custom EHR development with HIPAA-compliant architecture', 'Patient intake, clinical documentation, and care workflows', 'HL7 FHIR and interoperability with existing health systems', 'Secure patient portal with appointment and record access']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="health"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
