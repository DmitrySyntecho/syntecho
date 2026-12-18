import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-software-development/west-palm-beach',
  },
  title: 'Custom Software Development in West Palm Beach | Syntecho',
  description: 'Syntecho is a trusted custom software development company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
  keywords: 'custom software development West Palm Beach, software development Boca Raton, app development Fort Lauderdale, software development South Florida, custom software development Florida',
  openGraph: {
    images: ogImage('Custom SW Dev Company in West Palm Beach | Syntecho', '/custom-software-development/west-palm-beach'),
    title: 'Custom SW Dev Company in West Palm Beach | Syntecho',
    description: 'Syntecho is a trusted custom software development company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development/west-palm-beach',
  },
}

export default function WestPalmBeach() {
  return (
    <main>
      <CityServiceHero
        service="Custom Software Development"
        serviceSlug="custom-software-development"
        city="West Palm Beach"
        citySlug="west-palm-beach"
        state="Florida"
        region="South Florida"
        description="Syntecho provides custom software development services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Software engineered around your exact business processes',
          'Full code ownership — no vendor lock-in or licensing fees',
          'Scalable architecture built to grow with your business',
          'Experienced team with enterprise delivery track record',
        ]}
      />

      <Section
        tone="white"
        title={<>Custom Software Development Services in South Florida</>}
        lead={<>West Palm Beach and South Florida are home to growing companies across professional services, finance, healthcare, real estate, and hospitality. Many of these businesses outgrow off-the-shelf software and need custom systems engineered around their specific operations. Syntecho specializes in building custom software for South Florida companies that need to scale operations, improve visibility, and automate manual processes.</>}
      />

      <Section
        tone="paper"
        title={<>Why West Palm Beach Companies Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Local Partnership", description: <>We're familiar with the South Florida business landscape and work with companies in the region to understand their specific needs.</> },
            { title: "Custom, Not Off-the-Shelf", description: <>We build software engineered specifically for your business, not forced into generic platforms.</> },
            { title: "Operational Excellence", description: <>We design systems that give you competitive advantage through technology only you control.</> },
            { title: "Full Ownership", description: <>You own your code and data. No vendor lock-in, no expensive licensing constraints.</> },
            { title: "Scalable Architecture", description: <>Systems built to grow with your business without expensive replacements.</> },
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
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Professional Services:</strong> Law firms, consulting practices, staffing agencies, and advisory businesses need engagement management systems, client portals, and operational automation.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Financial Services:</strong> Accounting firms, wealth management practices, and finance companies need custom reporting systems, compliance automation, and financial workflows.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Medical practices, healthcare organizations, and wellness companies need patient management systems, scheduling automation, and operational platforms.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Real Estate:</strong> Real estate teams, property management companies, and development firms need portfolio management systems and operations automation.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Hospitality & Events:</strong> Hotels, restaurants, and event companies need reservation systems, operations management, and guest experience platforms.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Custom Software Solutions for West Palm Beach Businesses</>}
      >
        <CheckList
          cols={2}
          items={[
            <>Custom operational platforms and business systems</>,
            <>Enterprise software and mobile app development</>,
            <>AI automation and intelligent workflow systems</>,
            <>Client portals and self-service platforms</>,
            <>Sales automation and revenue operations systems</>,
            <>Financial reporting and business intelligence dashboards</>,
            <>API integrations connecting your tech stack</>,
            <>ERP system implementation and Odoo integration</>,
          ]}
        />
      </Section>

      <Section
        tone="white"
        title={<>Other Services in West Palm Beach</>}
      >
        <FeatureGrid
          cols={3}
          items={[
            { title: "Mobile App Development", description: "iOS & Android apps for West Palm Beach businesses", href: '/mobile-app-development' },
            { title: "AI Software Development", description: "AI-powered automation and intelligent systems", href: '/ai-software-development' },
            { title: "Web Development", description: "Scalable web platforms and digital products", href: '/web-development' },
            { title: "IT Consulting", description: "Strategic IT guidance for growing businesses", href: '/it-consulting' },
            { title: "ERP Software Development", description: "Business systems and ERP solutions", href: '/erp-software-development' },
            { title: "Data Analytics", description: "Business intelligence and reporting systems", href: '/data-analytics' },
          ]}
        />
      </Section>

      <section className="rd rd-paper py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList
            items={[
              { q: "How much does custom software development cost in West Palm Beach?", a: <>Custom software development costs vary based on project complexity, features, integrations, and timeline. Small to mid-size systems typically range from $75K–$250K. See our <Link href="/resources/custom-software-development-cost" className="underline underline-offset-4" style={{ color: 'var(--rd-accent)' }}>software development cost guide</Link> for detailed pricing information.</> },
              { q: "How long does a custom software project take?", a: <>Typical custom software projects take 4–8 months from start to finish, depending on complexity and scope. We provide a detailed timeline during discovery and planning.</> },
              { q: "Do we own the software you build?", a: <>Yes. You own the code, architecture, and all intellectual property. No vendor lock-in, no licensing constraints.</> },
            ]}
          />
        </div>
      </section>

      <section className="rd rd-dark py-24 md:py-28">
        <div className="rd-container flex flex-col gap-12">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            Next step
          </span>
          <FeatureGrid
            dark
            items={[
            { title: "Office Location", description: <>700 S. Rosemary Ave, Suite 204<br/>West Palm Beach, FL, US</>, icon: 'travel' },
            { title: "Direct Support", description: <>Dedicated project teams and local account managers</>, icon: 'support' },
            { title: "Quick Response", description: <>Fast communication and flexible local engagement</>, icon: 'contact' },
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
