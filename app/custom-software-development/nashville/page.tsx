import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-software-development/nashville',
  },
  title: 'Custom Software Development Company in Nashville | Syntecho',
  description: 'Syntecho is a trusted custom software development company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
  keywords: 'custom software development Nashville, software development Nashville TN, app development Nashville, custom software Tennessee, software company Nashville',
  openGraph: {
    title: 'Custom Software Development Company in Nashville | Syntecho',
    description: 'Syntecho is a trusted custom software development company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development/nashville',
  },
}

export default function Nashville() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Custom Software Development"
        serviceSlug="custom-software-development"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        description="Syntecho provides custom software development services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Custom Software Development Services in Nashville</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Nashville is one of the Southeast's fastest-growing business cities, with a thriving ecosystem of healthcare, music & entertainment, logistics, financial services, and professional services companies. Syntecho builds custom software for Nashville businesses that are ready to move beyond off-the-shelf tools and invest in technology that drives real operational advantage.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Companies Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Business-First Approach:</strong> We learn your operations before writing a line of code.</li>
                <li><strong>Enterprise & Startup Ready:</strong> We serve established enterprises and high-growth startups alike.</li>
                <li><strong>AI-Powered Solutions:</strong> Intelligent automation integrated into your core systems.</li>
                <li><strong>Full Ownership:</strong> You own all code and intellectual property. No vendor lock-in.</li>
                <li><strong>Proven Delivery:</strong> Structured process from discovery through deployment and support.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li><strong>Healthcare:</strong> Nashville is a national healthcare hub — we build HIPAA-compliant systems, EHR integrations, and patient management platforms for providers and health tech companies.</li>
                <li><strong>Logistics & Transportation:</strong> Fleet management, route optimization, and supply chain platforms for logistics operators.</li>
                <li><strong>Financial Services:</strong> Custom fintech applications, compliance tools, and reporting systems.</li>
                <li><strong>Professional Services:</strong> Client portals, engagement management systems, and billing automation.</li>
                <li><strong>Hospitality & Entertainment:</strong> Booking systems, event management platforms, and operations software.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Nashville</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/mobile-app-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Nashville businesses</p>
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
                <Link href="/healthcare-software-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Healthcare Software</h3>
                  <p className="text-sm text-foreground/60">HIPAA-compliant healthcare systems</p>
                </Link>
                <Link href="/data-analytics" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting systems</p>
                </Link>
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-lg border border-border">
              <MapPin className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Serving Nashville</h3>
              <p className="text-foreground/60 text-sm">Nashville, TN and surrounding areas</p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <Phone className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Direct Support</h3>
              <p className="text-foreground/60 text-sm">Dedicated project teams and account managers</p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <Mail className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Quick Response</h3>
              <p className="text-foreground/60 text-sm">Fast communication and flexible engagement</p>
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
