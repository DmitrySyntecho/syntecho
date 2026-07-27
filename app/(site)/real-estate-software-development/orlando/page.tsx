import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/real-estate-software-development/orlando',
  },
  title: 'Real Estate Software Development Company in Orlando | Syntecho',
  description: "Transform your real estate business with Syntecho's custom software in Orlando, built to streamline listings, client management, and transaction workflows.",
  keywords: 'real estate software development compa in orlando, real estate software development compa in orlando orlando, software development orlando',
  openGraph: {
    title: 'Real Estate Software Development Compa in Orlando | Syntecho',
    description: 'Syntecho is a Orlando-based trusted real estate software development company offering custom property management, CRM, and real estate platform solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/real-estate-software-development/orlando',
  },
}

export default function RealEstateSoftwareDevelopmentOrlandoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Real Estate Software Development"
        serviceSlug="real-estate-software-development"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        h1="Real Estate Software Development Company in Orlando, FL"
        description="Syntecho provides real estate software development services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Property listing platforms with MLS and IDX integration',
          'CRM for lead tracking and agent management',
          'Transaction management and e-signature workflows',
          'Rental management portals and tenant self-service',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Real Estate Software Development Services in Orlando, Florida</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Businesses in Central Florida face unique challenges and opportunities. Syntecho's real estate software development services are designed to help local companies automate workflows, scale operations, and gain competitive advantage through technology built specifically for your needs.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Orlando Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Local Market Understanding:</strong> We understand the Central Florida business landscape and the industries that drive it.</li>
                <li><strong>Enterprise-Grade Quality:</strong> Software built to scale with your business, not limit it.</li>
                <li><strong>Full Code Ownership:</strong> You own everything we build. No vendor lock-in, ever.</li>
                <li><strong>Transparent Process:</strong> Regular updates, clear timelines, and predictable delivery.</li>
                <li><strong>Ongoing Support:</strong> We don't disappear after launch — we grow with you.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Orlando</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                                <li><strong>Hospitality & Tourism:</strong> Custom real estate software development solutions tailored for hospitality & tourism companies in Orlando.</li>
                <li><strong>Healthcare:</strong> Custom real estate software development solutions tailored for healthcare companies in Orlando.</li>
                <li><strong>Logistics:</strong> Custom real estate software development solutions tailored for logistics companies in Orlando.</li>
                <li><strong>Professional Services:</strong> Custom real estate software development solutions tailored for professional services companies in Orlando.</li>
                <li><strong>Real Estate:</strong> Custom real estate software development solutions tailored for real estate companies in Orlando.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Related Services in Orlando</h2>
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
              <h3 className="font-bold mb-2">Serving Orlando</h3>
              <p className="text-foreground/60 text-sm">Orlando, Kissimmee, and Central Florida</p>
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
            <Link href="/real-estate-software-development" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View Real Estate Software Development
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
