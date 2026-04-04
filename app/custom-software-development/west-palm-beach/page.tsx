import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-software-development/west-palm-beach',
  },
  title: 'Custom Software Development in West Palm Beach | Syntecho',
  description: 'Syntecho is a trusted custom software development company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
  keywords: 'custom software development West Palm Beach, software development Boca Raton, app development Fort Lauderdale, software development South Florida, custom software development Florida',
  openGraph: {
    title: 'Custom SW Dev Company in West Palm Beach | Syntecho',
    description: 'Syntecho is a trusted custom software development company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development/west-palm-beach',
  },
}

export default function WestPalmBeach() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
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
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Custom Software Development Services in South Florida</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">West Palm Beach and South Florida are home to growing companies across professional services, finance, healthcare, real estate, and hospitality. Many of these businesses outgrow off-the-shelf software and need custom systems engineered around their specific operations. Syntecho specializes in building custom software for South Florida companies that need to scale operations, improve visibility, and automate manual processes.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why West Palm Beach Companies Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Local Partnership:</strong> We're familiar with the South Florida business landscape and work with companies in the region to understand their specific needs.</li>
                <li><strong>Custom, Not Off-the-Shelf:</strong> We build software engineered specifically for your business, not forced into generic platforms.</li>
                <li><strong>Operational Excellence:</strong> We design systems that give you competitive advantage through technology only you control.</li>
                <li><strong>Full Ownership:</strong> You own your code and data. No vendor lock-in, no expensive licensing constraints.</li>
                <li><strong>Scalable Architecture:</strong> Systems built to grow with your business without expensive replacements.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in West Palm Beach</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li><strong>Professional Services:</strong> Law firms, consulting practices, staffing agencies, and advisory businesses need engagement management systems, client portals, and operational automation.</li>
                <li><strong>Financial Services:</strong> Accounting firms, wealth management practices, and finance companies need custom reporting systems, compliance automation, and financial workflows.</li>
                <li><strong>Healthcare:</strong> Medical practices, healthcare organizations, and wellness companies need patient management systems, scheduling automation, and operational platforms.</li>
                <li><strong>Real Estate:</strong> Real estate teams, property management companies, and development firms need portfolio management systems and operations automation.</li>
                <li><strong>Hospitality & Events:</strong> Hotels, restaurants, and event companies need reservation systems, operations management, and guest experience platforms.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Custom Software Solutions for West Palm Beach Businesses</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>Custom operational platforms and business systems</li>
                <li>Enterprise software and mobile app development</li>
                <li>AI automation and intelligent workflow systems</li>
                <li>Client portals and self-service platforms</li>
                <li>Sales automation and revenue operations systems</li>
                <li>Financial reporting and business intelligence dashboards</li>
                <li>API integrations connecting your tech stack</li>
                <li>ERP system implementation and Odoo integration</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in West Palm Beach</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/mobile-app-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for West Palm Beach businesses</p>
                </Link>
                <Link href="/ai-software-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered automation and intelligent systems</p>
                </Link>
                <Link href="/web-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Scalable web platforms and digital products</p>
                </Link>
                <Link href="/it-consulting" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
                </Link>
                <Link href="/erp-software-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">ERP Software Development</h3>
                  <p className="text-sm text-foreground/60">Business systems and ERP solutions</p>
                </Link>
                <Link href="/data-analytics" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting systems</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">How much does custom software development cost in West Palm Beach?</h3>
                  <p className="text-foreground/70">Custom software development costs vary based on project complexity, features, integrations, and timeline. Small to mid-size systems typically range from $75K–$250K. See our <Link href="/resources/custom-software-development-cost" className="text-primary hover:underline">software development cost guide</Link> for detailed pricing information.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How long does a custom software project take?</h3>
                  <p className="text-foreground/70">Typical custom software projects take 4–8 months from start to finish, depending on complexity and scope. We provide a detailed timeline during discovery and planning.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Do we own the software you build?</h3>
                  <p className="text-foreground/70">Yes. You own the code, architecture, and all intellectual property. No vendor lock-in, no licensing constraints.</p>
                </div>
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-lg border border-border">
              <MapPin className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Office Location</h3>
              <p className="text-foreground/60 text-sm">700 S. Rosemary Ave, Suite 204<br/>West Palm Beach, FL, US</p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <Phone className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Direct Support</h3>
              <p className="text-foreground/60 text-sm">Dedicated project teams and local account managers</p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <Mail className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Quick Response</h3>
              <p className="text-foreground/60 text-sm">Fast communication and flexible local engagement</p>
            </div>
          </div>

          <div className="flex gap-4 mt-12">
            <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/custom-software-development" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
