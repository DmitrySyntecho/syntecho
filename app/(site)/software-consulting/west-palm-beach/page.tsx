import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/software-consulting/west-palm-beach',
  },
  title: 'Software Consulting Company in West Palm Beach | Syntecho',
  description: "Unlock your business potential with Syntecho's software consulting in West Palm Beach, Florida. We plan, architect, and deliver complex software initiatives...",
  keywords: 'software consulting services in west palm beach, software consulting services in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Software Consulting Services in West Palm Beach | Syntecho', '/software-consulting/west-palm-beach'),
    title: 'Software Consulting Services in West Palm Beach | Syntecho',
    description: 'Syntecho offers expert software consulting services to help businesses design, build, and optimize custom software solutions t Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/software-consulting/west-palm-beach',
  },
}

export default function SoftwareConsultingWestPalmBeachPage() {
  return (
    <main>
      <CityServiceHero
        service="Software Consulting"
        serviceSlug="software-consulting"
        city="West Palm Beach"
        citySlug="west-palm-beach"
        state="Florida"
        region="South Florida"
        h1="Software Consulting Company in West Palm Beach, FL"
        description="Syntecho provides software consulting services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Technology assessments and architectural recommendations',
          'Build-vs-buy analysis and vendor evaluation support',
          'Code quality audits and technical debt remediation',
          'Agile coaching and software delivery process improvement',
        ]}
      />

      <Section
        tone="white"
        title={<>Software Consulting Services in West Palm Beach, Florida</>}
        lead={<>Businesses in South Florida face unique challenges and opportunities. Syntecho's software consulting services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</>}
      />

      <Section
        tone="paper"
        title={<>Why West Palm Beach Businesses Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Local Market Understanding", description: <>We understand the South Florida business landscape and the industries that drive it.</> },
            { title: "Enterprise-Grade Quality", description: <>Software built to scale with your business, not limit it.</> },
            { title: "Full Code Ownership", description: <>You own everything we build. No vendor lock-in, ever.</> },
            { title: "Transparent Process", description: <>Regular updates, clear timelines, and predictable delivery.</> },
            { title: "Ongoing Support", description: <>We don't disappear after launch — we grow with you.</> },
          ]}
        />
      </Section>

      <Section
        tone="white"
        title={<>Industries We Serve in West Palm Beach</>}
      >
        <CheckList
          cols={1}
          items={[
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Financial Services:</strong> Custom software consulting solutions tailored for financial services companies in West Palm Beach.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Custom software consulting solutions tailored for healthcare companies in West Palm Beach.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Real Estate:</strong> Custom software consulting solutions tailored for real estate companies in West Palm Beach.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Tourism:</strong> Custom software consulting solutions tailored for tourism companies in West Palm Beach.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Professional Services:</strong> Custom software consulting solutions tailored for professional services companies in West Palm Beach.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Related Services in West Palm Beach</>}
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
            { title: "Serving West Palm Beach", description: <>West Palm Beach, Boca Raton, and South Florida</>, icon: 'travel' },
            { title: "Dedicated Support", description: <>Direct access to your project team</>, icon: 'support' },
            { title: "Quick Response", description: <>Fast turnaround on all inquiries</>, icon: 'contact' },
            ]}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="rd-btn rd-btn-primary">
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/software-consulting" className="rd-btn rd-btn-ghost">
              View Software Consulting
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
