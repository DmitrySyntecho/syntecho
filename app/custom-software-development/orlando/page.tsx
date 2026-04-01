import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/custom-software-development/orlando/',
  },
  title: 'Custom Software Development Company in Orlando | Syntecho',
  description: 'Syntecho is a top-rated custom software development company in Orlando, FL. We build scalable enterprise software, mobile apps, and AI solutions.',
  keywords: 'custom software development Orlando, software development Orlando FL, app development Orlando, custom software Orlando, software company Orlando',
  openGraph: {
    title: 'Custom Software Development Company in Orlando | Syntecho',
    description: 'Syntecho is a top-rated custom software development company in Orlando, FL. We build scalable enterprise software, mobile apps, and AI solutions.',
    type: 'website',
    url: 'https://syntecho.com/custom-software-development/orlando/',
  },
}

export default function Orlando() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Custom Software Development Company in Orlando</h1>
          <p className="text-xl text-foreground/70 mb-8">Syntecho provides custom software development services for businesses in Orlando, Kissimmee, and throughout Central Florida. We build scalable enterprise software, mobile apps, and AI-powered solutions for growing companies in the region.</p>

          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Custom Software Development Services in Central Florida</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Orlando is one of Florida's fastest-growing tech and business hubs, home to companies across tourism, hospitality, healthcare, logistics, and professional services. Syntecho specializes in building custom software for Orlando companies that need to scale operations, automate manual workflows, and gain competitive advantage through technology.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Orlando Companies Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Enterprise-Grade Solutions:</strong> We build software that scales with your business, not generic tools that limit your growth.</li>
                <li><strong>Mobile App Expertise:</strong> iOS and Android apps engineered for performance and user experience.</li>
                <li><strong>AI Integration:</strong> Intelligent automation and AI-powered features built into your core systems.</li>
                <li><strong>Full Ownership:</strong> You own the code and all intellectual property. No vendor lock-in.</li>
                <li><strong>Scalable Architecture:</strong> Systems designed to grow without expensive rewrites.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Orlando</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li><strong>Hospitality & Tourism:</strong> Booking systems, reservation platforms, and guest experience management software.</li>
                <li><strong>Healthcare:</strong> Patient management systems, scheduling automation, and HIPAA-compliant platforms.</li>
                <li><strong>Logistics & Distribution:</strong> Supply chain management, fleet tracking, and warehouse systems.</li>
                <li><strong>Professional Services:</strong> Client portals, engagement management, and operational automation.</li>
                <li><strong>Real Estate:</strong> Property management platforms, CRM systems, and MLS integrations.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Orlando</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/mobile-app-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Orlando businesses</p>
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-lg border border-border">
              <MapPin className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Serving Orlando</h3>
              <p className="text-foreground/60 text-sm">Orlando, Kissimmee, and Central Florida</p>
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
