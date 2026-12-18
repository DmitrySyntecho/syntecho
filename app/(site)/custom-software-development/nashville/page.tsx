import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-software-development/nashville',
  },
  title: 'Custom Software Development Company in Nashville | Syntecho',
  description: 'Syntecho is a trusted custom software development company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
  keywords: 'custom software development Nashville, software development Nashville TN, app development Nashville, custom software Tennessee, software company Nashville',
  openGraph: {
    images: ogImage('Custom Software Development Company in Nashville | Syntecho', '/custom-software-development/nashville'),
    title: 'Custom Software Development Company in Nashville | Syntecho',
    description: 'Syntecho is a trusted custom software development company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development/nashville',
  },
}

export default function Nashville() {
  return (
    <main>
      <CityServiceHero
        service="Custom Software Development"
        serviceSlug="custom-software-development"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        description="Syntecho provides custom software development services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Software engineered around your exact business processes',
          'Full code ownership — no vendor lock-in or licensing fees',
          'Scalable architecture built to grow with your business',
          'Experienced team with enterprise delivery track record',
        ]}
      />

      <Section
        tone="white"
        title={<>Custom Software Development Services in Nashville</>}
        lead={<>Nashville is one of the Southeast's fastest-growing business cities, with a thriving ecosystem of healthcare, music & entertainment, logistics, financial services, and professional services companies. Syntecho builds custom software for Nashville businesses that are ready to move beyond off-the-shelf tools and invest in technology that drives real operational advantage.</>}
      />

      <Section
        tone="paper"
        title={<>Why Nashville Companies Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Business-First Approach", description: <>We learn your operations before writing a line of code.</> },
            { title: "Enterprise & Startup Ready", description: <>We serve established enterprises and high-growth startups alike.</> },
            { title: "AI-Powered Solutions", description: <>Intelligent automation integrated into your core systems.</> },
            { title: "Full Ownership", description: <>You own all code and intellectual property. No vendor lock-in.</> },
            { title: "Proven Delivery", description: <>Structured process from discovery through deployment and support.</> },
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
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Nashville is a national healthcare hub — we build HIPAA-compliant systems, EHR integrations, and patient management platforms for providers and health tech companies.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics & Transportation:</strong> Fleet management, route optimization, and supply chain platforms for logistics operators.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Financial Services:</strong> Custom fintech applications, compliance tools, and reporting systems.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Professional Services:</strong> Client portals, engagement management systems, and billing automation.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Hospitality & Entertainment:</strong> Booking systems, event management platforms, and operations software.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Other Services in Nashville</>}
      >
        <FeatureGrid
          cols={3}
          items={[
            { title: "Mobile App Development", description: "iOS & Android apps for Nashville businesses", href: '/mobile-app-development' },
            { title: "AI Software Development", description: "AI-powered automation and intelligent systems", href: '/ai-software-development' },
            { title: "Web Development", description: "Scalable web platforms and digital products", href: '/web-development' },
            { title: "IT Consulting", description: "Strategic IT guidance for growing businesses", href: '/it-consulting' },
            { title: "Healthcare Software", description: "HIPAA-compliant healthcare systems", href: '/healthcare-software-development' },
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
            { title: "Serving Nashville", description: <>Nashville, TN and surrounding areas</>, icon: 'travel' },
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
