import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, FeatureGrid, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/inventory-management-software/orlando',
  },
  title: 'Inventory Management Software Developm in Orlando | Syntecho',
  description: 'Syntecho builds custom inventory management software to streamline stock control, reduce waste, and optimize your supply chain. Serving Orlando, Florida.',
  keywords: 'inventory management software developm in orlando, inventory management software developm in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Inventory Management Software Developm in Orlando | Syntecho', '/inventory-management-software/orlando'),
    title: 'Inventory Management Software Developm in Orlando | Syntecho',
    description: 'Syntecho builds custom inventory management software to streamline stock control, reduce waste, and optimize your supply chain. Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/inventory-management-software/orlando',
  },
}

export default function InventoryManagementSoftwareOrlandoPage() {
  return (
    <main>
      <CityServiceHero
        service="Inventory Management Software"
        serviceSlug="inventory-management-software"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        description="Syntecho provides inventory management software services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Real-time stock tracking across locations and channels',
          'Automated reorder triggers and low-stock alerts',
          'Barcode and RFID scanning integration',
          'Integration with Shopify, Amazon, and ERP systems',
        ]}
      />

      <Section
        tone="white"
        title={<>Inventory Management Software Services in Orlando, Florida</>}
        lead={<>Businesses in Central Florida face unique challenges and opportunities. Syntecho's inventory management software services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</>}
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
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Hospitality & Tourism:</strong> Custom inventory management software solutions tailored for hospitality & tourism companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Healthcare:</strong> Custom inventory management software solutions tailored for healthcare companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Logistics:</strong> Custom inventory management software solutions tailored for logistics companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Professional Services:</strong> Custom inventory management software solutions tailored for professional services companies in Orlando.</>,
            <><strong className="font-medium" style={{ color: 'var(--rd-text)' }}>Real Estate:</strong> Custom inventory management software solutions tailored for real estate companies in Orlando.</>,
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
            <Link href="/inventory-management-software" className="rd-btn rd-btn-ghost">
              View Inventory Management Software
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
