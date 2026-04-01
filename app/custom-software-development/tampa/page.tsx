import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/custom-software-development/tampa/',
  },
  title: 'Custom Software Development Company in Tampa | Syntecho',
  description: 'Syntecho is a top-rated custom software development company in Tampa, FL. We build scalable enterprise software, mobile apps, and AI solutions.',
  keywords: 'custom software development Tampa, software development Tampa FL, app development Tampa, custom software Tampa, software company Tampa Bay',
  openGraph: {
    title: 'Custom Software Development Company in Tampa | Syntecho',
    description: 'Syntecho is a top-rated custom software development company in Tampa, FL. We build scalable enterprise software, mobile apps, and AI solutions.',
    type: 'website',
    url: 'https://syntecho.com/custom-software-development/tampa/',
  },
}

export default function Tampa() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Custom Software Development Company in Tampa</h1>
          <p className="text-xl text-foreground/70 mb-8">Syntecho provides custom software development services for businesses in Tampa, St. Petersburg, and throughout the Tampa Bay area. We build scalable enterprise software, mobile apps, and AI-powered solutions for growing companies in the region.</p>

          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Custom Software Development Services in Tampa Bay</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Tampa Bay is one of Florida's most dynamic business markets, home to companies in finance, healthcare, logistics, manufacturing, and professional services. Syntecho specializes in building custom software for Tampa companies that need to modernize operations, automate workflows, and build scalable digital products.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Tampa Companies Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Enterprise-Grade Solutions:</strong> Software built to scale with your business and handle enterprise-level complexity.</li>
                <li><strong>Mobile App Expertise:</strong> iOS and Android apps engineered for performance and user experience.</li>
                <li><strong>AI Integration:</strong> Intelligent automation and AI-powered features built directly into your systems.</li>
                <li><strong>Full Ownership:</strong> You own all code and intellectual property. No vendor lock-in.</li>
                <li><strong>Scalable Architecture:</strong> Clean, maintainable systems that grow without expensive rewrites.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Tampa</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li><strong>Financial Services:</strong> Custom fintech platforms, compliance automation, and reporting systems.</li>
                <li><strong>Healthcare:</strong> HIPAA-compliant patient management, scheduling, and clinical workflow systems.</li>
                <li><strong>Logistics & Supply Chain:</strong> Fleet management, warehouse systems, and supply chain platforms.</li>
                <li><strong>Professional Services:</strong> Client portals, project management systems, and billing automation.</li>
                <li><strong>Manufacturing:</strong> Production management, inventory systems, and ERP implementations.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Tampa</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/mobile-app-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Tampa businesses</p>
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
              <h3 className="font-bold mb-2">Serving Tampa Bay</h3>
              <p className="text-foreground/60 text-sm">Tampa, St. Petersburg, and surrounding areas</p>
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
