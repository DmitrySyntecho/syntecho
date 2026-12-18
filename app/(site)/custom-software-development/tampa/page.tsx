import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-software-development/tampa',
  },
  title: 'Custom Software Development Company in Tampa | Syntecho',
  description: 'Syntecho is a trusted custom software development company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
  keywords: 'custom software development Tampa, software development Tampa FL, app development Tampa, custom software Tampa, software company Tampa Bay',
  openGraph: {
    images: ogImage('Custom Software Development Company in Tampa | Syntecho', '/custom-software-development/tampa'),
    title: 'Custom Software Development Company in Tampa | Syntecho',
    description: 'Syntecho is a trusted custom software development company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development/tampa',
  },
}

export default function Tampa() {
  return (
    <main>
      <CityServiceHero
        service="Custom Software Development"
        serviceSlug="custom-software-development"
        city="Tampa"
        citySlug="tampa"
        state="Florida"
        region="the Tampa Bay Area"
        description="Syntecho provides custom software development services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Software engineered around your exact business processes',
          'Full code ownership — no vendor lock-in or licensing fees',
          'Scalable architecture built to grow with your business',
          'Experienced team with enterprise delivery track record',
        ]}
      />

      <Section
        tone="white"
        title={<>Custom Software Development Services in Tampa Bay</>}
        lead={<>Tampa Bay is one of Florida's most dynamic business markets, home to companies in finance, healthcare, logistics, manufacturing, and professional services. Syntecho specializes in building custom software for Tampa companies that need to modernize operations, automate workflows, and build scalable digital products.</>}
      />

      <Section
        tone="paper"
        title={<>Why Tampa Companies Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Enterprise-Grade Solutions", description: <>Software built to scale with your business and handle enterprise-level complexity.</> },
            { title: "Mobile App Expertise", description: <>iOS and Android apps engineered for performance and user experience.</> },
            { title: "AI Integration", description: <>Intelligent automation and AI-powered features built directly into your systems.</> },
            { title: "Full Ownership", description: <>You own all code and intellectual property. No vendor lock-in.</> },
            { title: "Scalable Architecture", description: <>Clean, maintainable systems that grow without expensive rewrites.</> },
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
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Financial Services:</strong> Custom fintech platforms, compliance automation, and reporting systems.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> HIPAA-compliant patient management, scheduling, and clinical workflow systems.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics & Supply Chain:</strong> Fleet management, warehouse systems, and supply chain platforms.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Professional Services:</strong> Client portals, project management systems, and billing automation.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Manufacturing:</strong> Production management, inventory systems, and ERP implementations.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Other Services in Tampa</>}
      >
        <FeatureGrid
          cols={3}
          items={[
            { title: "Mobile App Development", description: "iOS & Android apps for Tampa businesses", href: '/mobile-app-development' },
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
            { title: "Serving Tampa Bay", description: <>Tampa, St. Petersburg, and surrounding areas</>, icon: 'travel' },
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
