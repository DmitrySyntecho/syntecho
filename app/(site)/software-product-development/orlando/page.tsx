import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/software-product-development/orlando',
  },
  title: 'Software Product Development Company in Orlando | Syntecho',
  description: 'Syntecho is a Orlando-based trusted software product development company offering end-to-end product engineering, from ideation to launch and beyond.',
  keywords: 'software product development company in orlando, software product development company in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Software Product Development Company in Orlando | Syntecho', '/software-product-development/orlando'),
    title: 'Software Product Development Company in Orlando | Syntecho',
    description: 'Syntecho is a Orlando-based trusted software product development company offering end-to-end product engineering, from ideation to launch and beyond.',
    type: 'website',
    url: 'https://www.syntecho.com/software-product-development/orlando',
  },
}

export default function SoftwareProductDevelopmentOrlandoPage() {
  return (
    <main>
      <CityServiceHero
        service="Software Product Development"
        serviceSlug="software-product-development"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        description="Syntecho provides software product development services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Product strategy, UX design, and technical architecture',
          'Agile development with regular sprint demos',
          'Scalable cloud-native architecture from day one',
          'Launch support, monitoring, and post-release iteration',
        ]}
      />

      <Section
        tone="white"
        title={<>Software Product Development Services in Orlando, Florida</>}
        lead={<>Businesses in Central Florida face unique challenges and opportunities. Syntecho's software product development services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</>}
      />

      <Section tone="paper" title={<>Why Orlando Businesses Choose Syntecho</>}>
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

      <Section tone="white" title={<>Industries We Serve in Orlando</>}>
        <CheckList
          cols={1}
          items={[
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Hospitality & Tourism:</strong> Custom software product development solutions tailored for hospitality & tourism companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Custom software product development solutions tailored for healthcare companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics:</strong> Custom software product development solutions tailored for logistics companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Professional Services:</strong> Custom software product development solutions tailored for professional services companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Real Estate:</strong> Custom software product development solutions tailored for real estate companies in Orlando.</>,
          ]}
        />
      </Section>

      <Section tone="paper" title={<>Related Services in Orlando</>}>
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
            <Link href="/software-product-development" className="rd-btn rd-btn-ghost">
              View Software Product Development
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
