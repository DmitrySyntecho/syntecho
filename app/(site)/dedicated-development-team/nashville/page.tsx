import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/dedicated-development-team/nashville',
  },
  title: 'Dedicated Software Team in Nashville | Syntecho',
  description: 'Syntecho provides dedicated development teams for businesses that need skilled software engineers, designers, and QA specialists o Serving Nashville, Tennessee.',
  keywords: 'dedicated software team in nashville, dedicated software team in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Dedicated Software Team in Nashville | Syntecho', '/dedicated-development-team/nashville'),
    title: 'Dedicated Software Team in Nashville | Syntecho',
    description: 'Syntecho provides dedicated development teams for businesses that need skilled software engineers, designers, and QA specialists o Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/dedicated-development-team/nashville',
  },
}

export default function DedicatedDevelopmentTeamNashvillePage() {
  return (
    <main>
      <CityServiceHero
        service="Dedicated Development Team"
        serviceSlug="dedicated-development-team"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        description="Syntecho provides dedicated development team services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Senior engineers embedded in your team from day one',
          'Full-stack development across web, mobile, and cloud',
          'Flexible team scaling up or down as your needs change',
          'No recruiting overhead — we handle hiring and management',
        ]}
      />

      <Section
        tone="white"
        title={<>Dedicated Development Team Services in Nashville, Tennessee</>}
        lead={<>Businesses in Middle Tennessee face unique challenges and opportunities. Syntecho's dedicated development team services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</>}
      />

      <Section
        tone="paper"
        title={<>Why Nashville Businesses Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Local Market Understanding", description: <>We understand the Middle Tennessee business landscape and the industries that drive it.</> },
            { title: "Enterprise-Grade Quality", description: <>Software built to scale with your business, not limit it.</> },
            { title: "Full Code Ownership", description: <>You own everything we build. No vendor lock-in, ever.</> },
            { title: "Transparent Process", description: <>Regular updates, clear timelines, and predictable delivery.</> },
            { title: "Ongoing Support", description: <>We don't disappear after launch — we grow with you.</> },
          ]}
        />
      </Section>

      <Section
        tone="white"
        title={<>Industries We Serve in Nashville</>}
      >
        <CheckList
          cols={1}
          items={[
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Custom dedicated development team solutions tailored for healthcare companies in Nashville.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Entertainment:</strong> Custom dedicated development team solutions tailored for entertainment companies in Nashville.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics:</strong> Custom dedicated development team solutions tailored for logistics companies in Nashville.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Finance:</strong> Custom dedicated development team solutions tailored for finance companies in Nashville.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Hospitality:</strong> Custom dedicated development team solutions tailored for hospitality companies in Nashville.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Related Services in Nashville</>}
      >
        <FeatureGrid
          cols={2}
          items={[
            { title: "Custom Software Development", description: "Enterprise software built for your business", href: '/custom-software-development' },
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
            { title: "Serving Nashville", description: <>Nashville, Brentwood, and Middle Tennessee</>, icon: 'travel' },
            { title: "Dedicated Support", description: <>Direct access to your project team</>, icon: 'support' },
            { title: "Quick Response", description: <>Fast turnaround on all inquiries</>, icon: 'contact' },
            ]}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="rd-btn rd-btn-primary">
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/dedicated-development-team" className="rd-btn rd-btn-ghost">
              View Dedicated Development Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
