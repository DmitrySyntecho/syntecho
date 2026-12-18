import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/telemedicine-software-development/orlando',
  },
  title: 'Telemedicine Software Development Company in Orlando | Syntecho',
  description: 'Partner with Syntecho for telemedicine software development in Orlando, Florida. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for...',
  keywords: 'telemedicine software development comp in orlando, telemedicine software development comp in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Telemedicine Software Development Comp in Orlando | Syntecho', '/telemedicine-software-development/orlando'),
    title: 'Telemedicine Software Development Comp in Orlando | Syntecho',
    description: 'Syntecho is a leading telemedicine software development company offering custom telehealth platforms, video consultation, and remote p Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/telemedicine-software-development/orlando',
  },
}

export default function TelemedicineSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <PageHero
        title={<>Telemedicine Software Development Company in Orlando, FL</>}
        description={<>Syntecho provides telemedicine software development services for businesses in Orlando, Kissimmee, and Central Florida. Orlando is one of Florida's fastest-growing tech and business hubs, home to companies across tourism, hospitality, healthcare, logistics, and professional services. We partner with companies of all sizes to deliver scalable, results-driven technology solutions.</>}
      />

      <Section
        tone="white"
        title={<>Telemedicine Software Development Services in Orlando, Florida</>}
        lead={<>Businesses in Central Florida face unique challenges and opportunities. Syntecho's telemedicine software development services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</>}
      />

      <Section
        tone="paper"
        title={<>Why Orlando Businesses Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Local Market Understanding", description: <>We understand the Central Florida business landscape and the industries that drive it.</> },
            { title: "Enterprise-Grade Quality", description: <>Software built to scale with your business, not limit it.</> },
            { title: "Full Code Ownership", description: <>You own everything we build. No vendor lock-in, ever.</> },
            { title: "Transparent Process", description: <>Regular updates, clear timelines, and predictable delivery.</> },
            { title: "Ongoing Support", description: <>We don't disappear after launch — we grow with you.</> },
          ]}
        />
      </Section>

      <Section
        tone="white"
        title={<>Industries We Serve in Orlando</>}
      >
        <CheckList
          cols={1}
          items={[
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Hospitality & Tourism:</strong> Custom telemedicine software development solutions tailored for hospitality & tourism companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Custom telemedicine software development solutions tailored for healthcare companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics:</strong> Custom telemedicine software development solutions tailored for logistics companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Professional Services:</strong> Custom telemedicine software development solutions tailored for professional services companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Real Estate:</strong> Custom telemedicine software development solutions tailored for real estate companies in Orlando.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Related Services in Orlando</>}
      >
        <FeatureGrid
          cols={2}
          items={[
            { title: "Custom Software Development", description: "Enterprise software built for your business", href: '/' },
            { title: "Web Development", description: "Scalable web platforms and applications", href: '/web-development' },
            { title: "AI Software Development", description: "Intelligent automation and AI-powered systems", href: '/ai-software-development' },
            { title: "IT Consulting", description: "Strategic technology guidance for growth", href: '/it-consulting' },
          ]}
        />
      </Section>

      <section className="rd rd-dark py-24 md:py-28">
        <div className="rd-container flex flex-col gap-12">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            Next step
          </span>
          <FeatureGrid
            dark
            items={[
            { title: "Serving Orlando", description: <>Orlando, Kissimmee, and Central Florida</>, icon: 'travel' },
            { title: "Dedicated Support", description: <>Direct access to your project team</>, icon: 'support' },
            { title: "Quick Response", description: <>Fast turnaround on all inquiries</>, icon: 'contact' },
            ]}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="rd-btn rd-btn-primary">
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/telemedicine-software-development" className="rd-btn rd-btn-ghost">
              View Telemedicine Software Development
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
