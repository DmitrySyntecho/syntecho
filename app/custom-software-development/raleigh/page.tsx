import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/custom-software-development/raleigh',
  },
  title: 'Custom Software Development Company in Raleigh | Syntecho',
  description: 'Syntecho is a trusted custom software development company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
  keywords: 'custom software development Raleigh, software development Raleigh NC, app development Raleigh, custom software Durham, software company Research Triangle',
  openGraph: {
    title: 'Custom Software Development Company in Raleigh | Syntecho',
    description: 'Syntecho is a trusted custom software development company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development/raleigh',
  },
}

export default function Raleigh() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Custom Software Development"
        serviceSlug="custom-software-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        description="Syntecho provides custom software development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Custom Software Development in the Research Triangle</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">The Raleigh-Durham Research Triangle is one of the country's leading tech and innovation corridors, home to fast-growing companies in SaaS, biotech, healthcare, financial services, and enterprise software. Syntecho builds custom software for Research Triangle companies that need to move fast, scale efficiently, and build technology that creates real competitive advantage.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Companies Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Tech-Forward Development:</strong> Modern architecture, clean code, and engineering practices built for scale.</li>
                <li><strong>AI & ML Integration:</strong> AI-powered automation and machine learning features integrated into your core product.</li>
                <li><strong>Startup to Enterprise:</strong> We work with seed-stage startups and established enterprises alike.</li>
                <li><strong>Full Ownership:</strong> You own all code and intellectual property. No licensing constraints.</li>
                <li><strong>Fast Iteration:</strong> Agile delivery with frequent releases and transparent communication.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li><strong>SaaS & Tech Startups:</strong> Product development, platform engineering, and rapid MVP delivery.</li>
                <li><strong>Biotech & Life Sciences:</strong> Research data platforms, lab management systems, and regulatory compliance software.</li>
                <li><strong>Healthcare:</strong> HIPAA-compliant clinical systems, EHR integrations, and patient engagement platforms.</li>
                <li><strong>Financial Services:</strong> Custom fintech applications, reporting systems, and compliance automation.</li>
                <li><strong>Enterprise:</strong> Business systems engineering, ERP implementation, and workflow automation.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Raleigh</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/mobile-app-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Raleigh businesses</p>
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
                <Link href="/saas-development" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">SaaS Development</h3>
                  <p className="text-sm text-foreground/60">SaaS product development and platform engineering</p>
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
              <h3 className="font-bold mb-2">Serving Research Triangle</h3>
              <p className="text-foreground/60 text-sm">Raleigh, Durham, Chapel Hill & surrounding areas</p>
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
