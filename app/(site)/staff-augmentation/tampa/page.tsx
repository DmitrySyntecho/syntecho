import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/staff-augmentation/tampa',
  },
  title: 'Staff Augmentation in Tampa | Syntecho',
  description: 'Syntecho provides IT staff augmentation services to help businesses quickly scale their development teams with skilled engineers and spe Serving Tampa, Florida.',
  keywords: 'staff augmentation in tampa, staff augmentation in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Staff Augmentation in Tampa | Syntecho', '/staff-augmentation/tampa'),
    title: 'Staff Augmentation in Tampa | Syntecho',
    description: 'Syntecho provides IT staff augmentation services to help businesses quickly scale their development teams with skilled engineers and spe Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/staff-augmentation/tampa',
  },
}

export default function StaffAugmentationTampaPage() {
  return (
    <main>
      <CityServiceHero
        service="Staff Augmentation"
        serviceSlug="staff-augmentation"
        city="Tampa"
        citySlug="tampa"
        state="Florida"
        region="the Tampa Bay Area"
        description="Syntecho provides staff augmentation services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Vetted engineers ready to start in 1-2 weeks',
          'Works seamlessly with your existing team and processes',
          'Flexible hourly or monthly engagement models',
          'Easy to scale up or down based on project needs',
        ]}
      />

      <Section
        tone="white"
        title={<>Staff Augmentation Services in Tampa, Florida</>}
        lead={<>Businesses in Tampa Bay face unique challenges and opportunities. Syntecho's staff augmentation services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</>}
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
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Finance:</strong> Custom staff augmentation solutions tailored for finance companies in Tampa.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Custom staff augmentation solutions tailored for healthcare companies in Tampa.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics:</strong> Custom staff augmentation solutions tailored for logistics companies in Tampa.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Real Estate:</strong> Custom staff augmentation solutions tailored for real estate companies in Tampa.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Technology:</strong> Custom staff augmentation solutions tailored for technology companies in Tampa.</>,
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
            <Link href="/staff-augmentation" className="rd-btn rd-btn-ghost">
              View Staff Augmentation
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
