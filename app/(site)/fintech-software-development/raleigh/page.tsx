import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/raleigh',
  },
  title: 'Fintech Software Development Company in Raleigh | Syntecho',
  description: 'Unlock your fintech potential with Syntecho, a premier software development company in Raleigh, North Carolina. Experience innovation and excellence in...',
  keywords: 'fintech software development company in raleigh, fintech software development company in raleigh raleigh, software development raleigh',
  openGraph: {
    title: 'Fintech Software Development Company in Raleigh | Syntecho',
    description: 'Syntecho is a Raleigh-based leading fintech software development company offering custom payment systems, banking platforms, and financial technology solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/raleigh',
  },
}

export default function FintechSoftwareDevelopmentRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Fintech Software Development"
        serviceSlug="fintech-software-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="Fintech Software Development Company in Raleigh, NC"
        description="Syntecho provides fintech software development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'PCI-DSS compliant payment processing and gateway integrations',
          'Fraud detection and real-time transaction monitoring',
          'Open banking and financial data API integrations',
          'Regulatory compliance for SOX, PCI, and financial standards',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Fintech Software Development Services in Raleigh, North Carolina</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Businesses in Research Triangle face unique challenges and opportunities. Syntecho's fintech software development services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Local Market Understanding:</strong> We understand the Research Triangle business landscape and the industries that drive it.</li>
                <li><strong>Enterprise-Grade Quality:</strong> Software built to scale with your business, not limit it.</li>
                <li><strong>Full Code Ownership:</strong> You own everything we build. No vendor lock-in, ever.</li>
                <li><strong>Transparent Process:</strong> Regular updates, clear timelines, and predictable delivery.</li>
                <li><strong>Ongoing Support:</strong> We don't disappear after launch — we grow with you.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                                <li><strong>Technology:</strong> Custom fintech software development solutions tailored for technology companies in Raleigh.</li>
                <li><strong>Biotech:</strong> Custom fintech software development solutions tailored for biotech companies in Raleigh.</li>
                <li><strong>Financial Services:</strong> Custom fintech software development solutions tailored for financial services companies in Raleigh.</li>
                <li><strong>Education:</strong> Custom fintech software development solutions tailored for education companies in Raleigh.</li>
                <li><strong>Healthcare:</strong> Custom fintech software development solutions tailored for healthcare companies in Raleigh.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Related Services in Raleigh</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Enterprise software built for your business</p>
                </Link>
                <Link href="/web-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Scalable web platforms and applications</p>
                </Link>
                <Link href="/ai-software-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">Intelligent automation and AI-powered systems</p>
                </Link>
                <Link href="/it-consulting" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic technology guidance for growth</p>
                </Link>
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-lg border border-border">
              <MapPin className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Serving Raleigh</h3>
              <p className="text-foreground/60 text-sm">Raleigh, Durham, and the Research Triangle</p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <Phone className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Dedicated Support</h3>
              <p className="text-foreground/60 text-sm">Direct access to your project team</p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <Mail className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Quick Response</h3>
              <p className="text-foreground/60 text-sm">Fast turnaround on all inquiries</p>
            </div>
          </div>

          <div className="flex gap-4 mt-12">
            <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/fintech-software-development" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View Fintech Software Development
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
