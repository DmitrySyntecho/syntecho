import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/raleigh/',
  },
  title: 'Web Development Company in Raleigh | Syntecho',
  description: 'Elevate your online presence with our expert web development company in Raleigh, focused on creating scalable digital products that drive success',
  keywords: 'web development Raleigh, web development North Carolina, web development Research Triangle, software development Raleigh',
  openGraph: {
    title: 'Web Development Company in Raleigh | Syntecho',
    description: 'Syntecho is a trusted web development company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/raleigh',
  },
}

export default function WebDevelopmentRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="Web Development Company in Raleigh, NC for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom web apps with React, Next.js, and modern stacks',
          'Mobile-first responsive design on every device',
          'Performance-optimized for speed and Core Web Vitals',
          'API integrations with your existing tools and platforms',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Web Development Services for Raleigh Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">Raleigh's booming tech ecosystem demands web solutions that can keep pace with rapid growth and complex technical requirements. Syntecho designs and develops custom websites, web applications, and data-driven portals for biotech companies, university-affiliated research organizations, and enterprise technology firms throughout the Research Triangle. Whether you need a secure research collaboration portal, a product-facing application for your SaaS platform, or a high-performance marketing site, our engineers build solutions that are fast, scalable, and built for growth.</p>
              <p className="text-foreground/70 leading-relaxed mb-4">We use modern stacks including React, Next.js, and Node.js to deliver web experiences that meet the technical expectations of Raleigh's sophisticated business community. Every project is custom-built to your specifications — no templates, no shortcuts, no vendor lock-in.</p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li><strong>Industry Expertise:</strong> Deep experience serving biotech, research, and enterprise technology companies in the Research Triangle and beyond.</li>
                <li><strong>Custom Solutions:</strong> Every engagement is tailored to your specific workflows, compliance needs, and business goals — never off-the-shelf.</li>
                <li><strong>Proven Track Record:</strong> A consistent record of delivering complex web projects on time and on budget for high-growth organizations.</li>
                <li><strong>Full Ownership:</strong> You retain all code and intellectual property. No recurring license fees or platform dependencies.</li>
                <li><strong>Dedicated Support:</strong> Direct access to your engineering team throughout development and after launch.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li><strong>Biotech:</strong> Biotechnology and life sciences companies using web development to power research portals, data visualization tools, and regulatory-compliant patient-facing applications across the Research Triangle.</li>
                <li><strong>Research Institutions:</strong> Universities, think tanks, and research organizations building web platforms that support collaboration, grant management, and academic publishing workflows.</li>
                <li><strong>Enterprise Technology:</strong> Software companies, SaaS providers, and large technology organizations in Raleigh building high-performance web applications that serve thousands of users with reliability and speed.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Raleigh</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/mobile-app-development/raleigh/" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Raleigh businesses</p>
                </Link>
                <Link href="/ai-software-development/raleigh/" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Research Triangle companies</p>
                </Link>
                <Link href="/enterprise-software-development/raleigh/" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Scalable enterprise platforms for Raleigh organizations</p>
                </Link>
                <Link href="/it-consulting/raleigh/" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic technology guidance for growing businesses</p>
                </Link>
                <Link href="/cloud-migration/raleigh/" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Raleigh enterprises</p>
                </Link>
                <Link href="/data-analytics/raleigh/" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting solutions</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Raleigh?</h3>
                  <p className="text-foreground/70">Yes. Syntecho provides web development services to businesses throughout Raleigh, Durham, Chapel Hill, and the broader Research Triangle area. We offer both remote and on-site engagement models to fit your team's needs.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">Schedule a free consultation using the button below. We'll discuss your project requirements, timeline, and goals, then provide a detailed proposal tailored to your business.</p>
                </div>
              </div>
            </section>
          </div>

          <div className="flex gap-4 mt-12">
            <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/web-development" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All Web Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
