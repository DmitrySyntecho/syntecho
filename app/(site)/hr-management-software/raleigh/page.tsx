import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/hr-management-software/raleigh',
  },
  title: 'HR Management Software Development in Raleigh | Syntecho',
  description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses. Serving Raleigh, North Carolina.',
  keywords: 'hr management software development in raleigh, hr management software development in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('HR Management Software Development in Raleigh | Syntecho', '/hr-management-software/raleigh'),
    title: 'HR Management Software Development in Raleigh | Syntecho',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses. Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/hr-management-software/raleigh',
  },
}

export default function HrManagementSoftwareRaleighPage() {
  return (
    <main>
      <CityServiceHero
        service="HR Management Software"
        serviceSlug="hr-management-software"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        description="Syntecho provides HR management software services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Employee records, onboarding workflows, and org charts',
          'Time tracking, PTO management, and scheduling',
          'Performance reviews, goal setting, and feedback tools',
          'Employee self-service portals and mobile access',
        ]}
      />

      <Section
        tone="white"
        title={<>HR Management Software Services in Raleigh, North Carolina</>}
        lead={<>Businesses in Research Triangle face unique challenges and opportunities. Syntecho's hr management software services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</>}
      />

      <Section
        tone="paper"
        title={<>Why Raleigh Businesses Choose Syntecho</>}
      >
        <FeatureGrid
          items={[
            { title: "Local Market Understanding", description: <>We understand the Research Triangle business landscape and the industries that drive it.</> },
            { title: "Enterprise-Grade Quality", description: <>Software built to scale with your business, not limit it.</> },
            { title: "Full Code Ownership", description: <>You own everything we build. No vendor lock-in, ever.</> },
            { title: "Transparent Process", description: <>Regular updates, clear timelines, and predictable delivery.</> },
            { title: "Ongoing Support", description: <>We don't disappear after launch — we grow with you.</> },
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
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Technology:</strong> Custom hr management software solutions tailored for technology companies in Raleigh.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Biotech:</strong> Custom hr management software solutions tailored for biotech companies in Raleigh.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Financial Services:</strong> Custom hr management software solutions tailored for financial services companies in Raleigh.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Education:</strong> Custom hr management software solutions tailored for education companies in Raleigh.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Custom hr management software solutions tailored for healthcare companies in Raleigh.</>,
          ]}
        />
      </Section>

      <Section
        tone="paper"
        title={<>Related Services in Raleigh</>}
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
            { title: "Serving Raleigh", description: <>Raleigh, Durham, and the Research Triangle</>, icon: 'travel' },
            { title: "Dedicated Support", description: <>Direct access to your project team</>, icon: 'support' },
            { title: "Quick Response", description: <>Fast turnaround on all inquiries</>, icon: 'contact' },
            ]}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="rd-btn rd-btn-primary">
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/hr-management-software" className="rd-btn rd-btn-ghost">
              View HR Management Software
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
