import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/telemedicine-software-development/tampa',
  },
  title: 'Telemedicine Software Development Company in Tampa | Syntecho',
  description: 'Partner with Syntecho for telemedicine software development in Tampa, Florida. We deliver HIPAA-compliant, secure, and scalable virtual care solutions for...',
  keywords: 'telemedicine software development compan in tampa, telemedicine software development compan in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Telemedicine Software Development Compan in Tampa | Syntecho', '/telemedicine-software-development/tampa'),
    title: 'Telemedicine Software Development Compan in Tampa | Syntecho',
    description: 'Syntecho is a leading telemedicine software development company offering custom telehealth platforms, video consultation, and remote pat Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/telemedicine-software-development/tampa',
  },
}

export default function TelemedicineSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <PageHero
        title={<>Telemedicine Software Development Company in Tampa, FL</>}
        description={<>Syntecho provides telemedicine software development services for businesses in Tampa, St. Petersburg, and the Tampa Bay Area. Tampa is a rapidly growing business center in Florida, with a strong presence in finance, healthcare, logistics, and technology sectors. We partner with companies of all sizes to deliver scalable, results-driven technology solutions.</>}
      />

      <Section
        tone="white"
        title={<>Telemedicine Software Development Services in Tampa, Florida</>}
        lead={<>Businesses in Tampa Bay face unique challenges and opportunities. Syntecho's telemedicine software development services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</>}
      />

      <Section
        tone="paper"
        title={<>Why Tampa Businesses Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Local Market Understanding", description: <>We understand the Tampa Bay business landscape and the industries that drive it.</> },
            { title: "Enterprise-Grade Quality", description: <>Software built to scale with your business, not limit it.</> },
            { title: "Full Code Ownership", description: <>You own everything we build. No vendor lock-in, ever.</> },
            { title: "Transparent Process", description: <>Regular updates, clear timelines, and predictable delivery.</> },
            { title: "Ongoing Support", description: <>We don't disappear after launch — we grow with you.</> },
          ]}
        />
      </Section>

      <Section
        tone="white"
        title={<>Industries We Serve in Tampa</>}
      >
        <CheckList
          cols={1}
          items={[
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Finance:</strong> Custom telemedicine software development solutions tailored for finance companies in Tampa.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Custom telemedicine software development solutions tailored for healthcare companies in Tampa.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics:</strong> Custom telemedicine software development solutions tailored for logistics companies in Tampa.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Real Estate:</strong> Custom telemedicine software development solutions tailored for real estate companies in Tampa.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Technology:</strong> Custom telemedicine software development solutions tailored for technology companies in Tampa.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Related Services in Tampa</>}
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
            { title: "Serving Tampa", description: <>Tampa, St. Petersburg, and the Tampa Bay Area</>, icon: 'travel' },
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
