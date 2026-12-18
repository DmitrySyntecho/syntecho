import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-software-development/orlando',
  },
  title: 'Custom Software Development Company in Orlando | Syntecho',
  description: 'Syntecho is a trusted custom software development company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
  keywords: 'custom software development Orlando, software development Orlando FL, app development Orlando, custom software Orlando, software company Orlando',
  openGraph: {
    images: ogImage('Custom Software Development Company in Orlando | Syntecho', '/custom-software-development/orlando'),
    title: 'Custom Software Development Company in Orlando | Syntecho',
    description: 'Syntecho is a trusted custom software development company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development/orlando',
  },
}

export default function Orlando() {
  return (
    <main>
      <CityServiceHero
        service="Custom Software Development"
        serviceSlug="custom-software-development"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        description="Syntecho provides custom software development services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Software engineered around your exact business processes',
          'Full code ownership — no vendor lock-in or licensing fees',
          'Scalable architecture built to grow with your business',
          'Experienced team with enterprise delivery track record',
        ]}
      />

      <Section
        tone="white"
        title={<>Custom Software Development Services in Central Florida</>}
        lead={<>Orlando is one of Florida's fastest-growing tech and business hubs, home to companies across tourism, hospitality, healthcare, logistics, and professional services. Syntecho specializes in building custom software for Orlando companies that need to scale operations, automate manual workflows, and gain competitive advantage through technology.</>}
      />

      <Section
        tone="paper"
        title={<>Why Orlando Companies Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Enterprise-Grade Solutions", description: <>We build software that scales with your business, not generic tools that limit your growth.</> },
            { title: "Mobile App Expertise", description: <>iOS and Android apps engineered for performance and user experience.</> },
            { title: "AI Integration", description: <>Intelligent automation and AI-powered features built into your core systems.</> },
            { title: "Full Ownership", description: <>You own the code and all intellectual property. No vendor lock-in.</> },
            { title: "Scalable Architecture", description: <>Systems designed to grow without expensive rewrites.</> },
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
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Hospitality & Tourism:</strong> Booking systems, reservation platforms, and guest experience management software.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Patient management systems, scheduling automation, and HIPAA-compliant platforms.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics & Distribution:</strong> Supply chain management, fleet tracking, and warehouse systems.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Professional Services:</strong> Client portals, engagement management, and operational automation.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Real Estate:</strong> Property management platforms, CRM systems, and MLS integrations.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Other Services in Orlando</>}
      >
        <FeatureGrid
          cols={3}
          items={[
            { title: "Mobile App Development", description: "iOS & Android apps for Orlando businesses", href: '/mobile-app-development' },
            { title: "AI Software Development", description: "AI-powered automation and intelligent systems", href: '/ai-software-development' },
            { title: "Web Development", description: "Scalable web platforms and digital products", href: '/web-development' },
            { title: "IT Consulting", description: "Strategic IT guidance for growing businesses", href: '/it-consulting' },
            { title: "ERP Software Development", description: "Business systems and ERP solutions", href: '/erp-software-development' },
            { title: "Data Analytics", description: "Business intelligence and reporting systems", href: '/data-analytics' },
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
            { title: "Direct Support", description: <>Dedicated project teams and account managers</>, icon: 'support' },
            { title: "Quick Response", description: <>Fast communication and flexible engagement</>, icon: 'contact' },
            ]}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="rd-btn rd-btn-primary">
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/custom-software-development" className="rd-btn rd-btn-ghost">
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
