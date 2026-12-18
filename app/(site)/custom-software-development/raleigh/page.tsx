import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-software-development/raleigh',
  },
  title: 'Custom Software Development Company in Raleigh | Syntecho',
  description: 'Syntecho is a trusted custom software development company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
  keywords: 'custom software development Raleigh, software development Raleigh NC, app development Raleigh, custom software Durham, software company Research Triangle',
  openGraph: {
    images: ogImage('Custom Software Development Company in Raleigh | Syntecho', '/custom-software-development/raleigh'),
    title: 'Custom Software Development Company in Raleigh | Syntecho',
    description: 'Syntecho is a trusted custom software development company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development/raleigh',
  },
}

export default function Raleigh() {
  return (
    <main>
      <CityServiceHero
        service="Custom Software Development"
        serviceSlug="custom-software-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        description="Syntecho provides custom software development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Software engineered around your exact business processes',
          'Full code ownership — no vendor lock-in or licensing fees',
          'Scalable architecture built to grow with your business',
          'Experienced team with enterprise delivery track record',
        ]}
      />

      <Section
        tone="white"
        title={<>Custom Software Development in the Research Triangle</>}
        lead={<>The Raleigh-Durham Research Triangle is one of the country's leading tech and innovation corridors, home to fast-growing companies in SaaS, biotech, healthcare, financial services, and enterprise software. Syntecho builds custom software for Research Triangle companies that need to move fast, scale efficiently, and build technology that creates real competitive advantage.</>}
      />

      <Section
        tone="paper"
        title={<>Why Raleigh Companies Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Tech-Forward Development", description: <>Modern architecture, clean code, and engineering practices built for scale.</> },
            { title: "AI & ML Integration", description: <>AI-powered automation and machine learning features integrated into your core product.</> },
            { title: "Startup to Enterprise", description: <>We work with seed-stage startups and established enterprises alike.</> },
            { title: "Full Ownership", description: <>You own all code and intellectual property. No licensing constraints.</> },
            { title: "Fast Iteration", description: <>Agile delivery with frequent releases and transparent communication.</> },
          ]}
        />
      </Section>

      <Section
        tone="white"
        title={<>Industries We Serve in Raleigh</>}
      >
        <CheckList
          cols={1}
          items={[
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>SaaS & Tech Startups:</strong> Product development, platform engineering, and rapid MVP delivery.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Biotech & Life Sciences:</strong> Research data platforms, lab management systems, and regulatory compliance software.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> HIPAA-compliant clinical systems, EHR integrations, and patient engagement platforms.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Financial Services:</strong> Custom fintech applications, reporting systems, and compliance automation.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Enterprise:</strong> Business systems engineering, ERP implementation, and workflow automation.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Other Services in Raleigh</>}
      >
        <FeatureGrid
          cols={3}
          items={[
            { title: "Mobile App Development", description: "iOS & Android apps for Raleigh businesses", href: '/mobile-app-development' },
            { title: "AI Software Development", description: "AI-powered automation and intelligent systems", href: '/ai-software-development' },
            { title: "Web Development", description: "Scalable web platforms and digital products", href: '/web-development' },
            { title: "IT Consulting", description: "Strategic IT guidance for growing businesses", href: '/it-consulting' },
            { title: "SaaS Development", description: "SaaS product development and platform engineering", href: '/saas-development' },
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
            { title: "Serving Research Triangle", description: <>Raleigh, Durham, Chapel Hill & surrounding areas</>, icon: 'travel' },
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
