import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'
import { CityServiceHero } from '@/components/city/city-service-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-development/raleigh',
  },
  title: 'Odoo ERP Development in Raleigh | Syntecho',
  description: 'Syntecho is a Raleigh-based trusted Odoo development company offering custom Odoo ERP development, module customization, and Odoo implementation services.',
  keywords: 'odoo erp development in raleigh, odoo erp development in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo ERP Development in Raleigh | Syntecho', '/odoo-development/raleigh'),
    title: 'Odoo ERP Development in Raleigh | Syntecho',
    description: 'Syntecho is a Raleigh-based trusted Odoo development company offering custom Odoo ERP development, module customization, and Odoo implementation services.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-development/raleigh',
  },
}

export default function OdooDevelopmentRaleighPage() {
  return (
    <main>
      <CityServiceHero
        service="Odoo Development"
        serviceSlug="odoo-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        description="Syntecho provides Odoo development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom Odoo module development for any business process',
          'Odoo implementation from planning through go-live',
          'UI/UX customization and white-label Odoo solutions',
          'Integration with external systems via REST and XML-RPC',
        ]}
      />
      <Section tone="white" kicker="Odoo development" title="Odoo Development Services in Raleigh, North Carolina" lead="Businesses in Research Triangle face unique challenges and opportunities. Syntecho's odoo development services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs." />

      <Section tone="paper" kicker="Why Syntecho" title="Why Raleigh Businesses Choose Syntecho">
        <CheckList
          items={[
            <><strong className="font-medium">Local Market Understanding:</strong> We understand the Research Triangle business landscape and the industries that drive it.</>,
            <><strong className="font-medium">Enterprise-Grade Quality:</strong> Software built to scale with your business, not limit it.</>,
            <><strong className="font-medium">Full Code Ownership:</strong> You own everything we build. No vendor lock-in, ever.</>,
            <><strong className="font-medium">Transparent Process:</strong> Regular updates, clear timelines, and predictable delivery.</>,
            <><strong className="font-medium">Ongoing Support:</strong> We don't disappear after launch — we grow with you.</>,
          ]}
        />
      </Section>

      <Section tone="white" kicker="Industries" title="Industries We Serve in Raleigh">
        <CheckList
          items={[
            <><strong className="font-medium">Technology:</strong> Custom odoo development solutions tailored for technology companies in Raleigh.</>,
            <><strong className="font-medium">Biotech:</strong> Custom odoo development solutions tailored for biotech companies in Raleigh.</>,
            <><strong className="font-medium">Financial Services:</strong> Custom odoo development solutions tailored for financial services companies in Raleigh.</>,
            <><strong className="font-medium">Education:</strong> Custom odoo development solutions tailored for education companies in Raleigh.</>,
            <><strong className="font-medium">Healthcare:</strong> Custom odoo development solutions tailored for healthcare companies in Raleigh.</>,
          ]}
        />
      </Section>

      <Section tone="paper" kicker="Related services" title="Related Services in Raleigh">
        <FeatureGrid
          cols={2}
          items={[
            { title: 'Custom Software Development', description: 'Enterprise software built for your business', href: '/' },
            { title: 'Web Development', description: 'Scalable web platforms and applications', href: '/web-development' },
            { title: 'AI Software Development', description: 'Intelligent automation and AI-powered systems', href: '/ai-software-development' },
            { title: 'IT Consulting', description: 'Strategic technology guidance for growth', href: '/it-consulting' },
          ]}
        />
      </Section>

      <Section tone="white">
        <FeatureGrid
          items={[
            { title: 'Serving Raleigh', description: 'Raleigh, Durham, and the Research Triangle', icon: 'contact' },
            { title: 'Dedicated Support', description: 'Direct access to your project team', icon: 'support' },
            { title: 'Quick Response', description: 'Fast turnaround on all inquiries', icon: 'visibility' },
          ]}
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="rd-btn rd-btn-primary">
            Get a Free Consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/odoo-development" className="rd-btn rd-btn-outline">
            View Odoo Development
          </Link>
        </div>
      </Section>
    </main>
  )
}
