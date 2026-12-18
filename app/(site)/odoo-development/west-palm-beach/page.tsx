import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'
import { CityServiceHero } from '@/components/city/city-service-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-development/west-palm-beach',
  },
  title: 'Odoo ERP Development in West Palm Beach | Syntecho',
  description: 'Syntecho is a trusted Odoo development company offering custom Odoo ERP development, module customization, and Odoo implementation services.',
  keywords: 'odoo erp development in west palm beach, odoo erp development in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo ERP Development in West Palm Beach | Syntecho', '/odoo-development/west-palm-beach'),
    title: 'Odoo ERP Development in West Palm Beach | Syntecho',
    description: 'Syntecho is a trusted Odoo development company offering custom Odoo ERP development, module customization, and Odoo implementation services.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-development/west-palm-beach',
  },
}

export default function OdooDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <CityServiceHero
        service="Odoo Development"
        serviceSlug="odoo-development"
        city="West Palm Beach"
        citySlug="west-palm-beach"
        state="Florida"
        region="South Florida"
        description="Syntecho provides Odoo development services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom Odoo module development for any business process',
          'Odoo implementation from planning through go-live',
          'UI/UX customization and white-label Odoo solutions',
          'Integration with external systems via REST and XML-RPC',
        ]}
      />
      <Section tone="white" kicker="Odoo development" title="Odoo Development Services in West Palm Beach, Florida" lead="Businesses in South Florida face unique challenges and opportunities. Syntecho's odoo development services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs." />

      <Section tone="paper" kicker="Why Syntecho" title="Why West Palm Beach Businesses Choose Syntecho">
        <CheckList
          items={[
            <><strong className="font-medium">Local Market Understanding:</strong> We understand the South Florida business landscape and the industries that drive it.</>,
            <><strong className="font-medium">Enterprise-Grade Quality:</strong> Software built to scale with your business, not limit it.</>,
            <><strong className="font-medium">Full Code Ownership:</strong> You own everything we build. No vendor lock-in, ever.</>,
            <><strong className="font-medium">Transparent Process:</strong> Regular updates, clear timelines, and predictable delivery.</>,
            <><strong className="font-medium">Ongoing Support:</strong> We don't disappear after launch — we grow with you.</>,
          ]}
        />
      </Section>

      <Section tone="white" kicker="Industries" title="Industries We Serve in West Palm Beach">
        <CheckList
          items={[
            <><strong className="font-medium">Financial Services:</strong> Custom odoo development solutions tailored for financial services companies in West Palm Beach.</>,
            <><strong className="font-medium">Healthcare:</strong> Custom odoo development solutions tailored for healthcare companies in West Palm Beach.</>,
            <><strong className="font-medium">Real Estate:</strong> Custom odoo development solutions tailored for real estate companies in West Palm Beach.</>,
            <><strong className="font-medium">Tourism:</strong> Custom odoo development solutions tailored for tourism companies in West Palm Beach.</>,
            <><strong className="font-medium">Professional Services:</strong> Custom odoo development solutions tailored for professional services companies in West Palm Beach.</>,
          ]}
        />
      </Section>

      <Section tone="paper" kicker="Related services" title="Related Services in West Palm Beach">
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
            { title: 'Serving West Palm Beach', description: 'West Palm Beach, Boca Raton, and South Florida', icon: 'contact' },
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
