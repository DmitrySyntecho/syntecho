import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/nashville',
  },
  title: 'Software Development Company in Nashville | Syntecho',
  description: 'Syntecho is a Nashville-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses...',
  keywords: 'software development company in nashville, software development company in nashville nashville, software development nashville',
  openGraph: {
    title: 'Software Development Company in Nashville | Syntecho',
    description: 'Syntecho is a Nashville-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses...',
    type: 'website',
    url: 'https://www.syntecho.com/nashville',
  },
}

export default function NashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-foreground/50 text-sm mb-6">
            <MapPin size={16} />
            <span>Nashville, Tennessee</span>
          </div>
          <h1 className="text-5xl font-bold mb-6">Software Development Company in Nashville</h1>
          <p className="text-xl text-foreground/70 mb-12">Nashville is one of the South's fastest-growing cities, with a booming healthcare IT sector, logistics industry, and a thriving entrepreneurial ecosystem. Syntecho provides custom software development, AI solutions, and IT consulting to businesses throughout Nashville, Brentwood, and Middle Tennessee.</p>

          <h2 className="text-3xl font-bold mb-8">Software Development Services in Nashville</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
                <Link href="/custom-software-development/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Enterprise software built for your business</p>
                </Link>
                <Link href="/web-development/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">Web Development</h3>
                  <p className="text-sm text-foreground/60">Scalable web platforms and digital products</p>
                </Link>
                <Link href="/ai-software-development/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">Intelligent automation and AI-powered systems</p>
                </Link>
                <Link href="/mobile-app-development/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS and Android apps for your business</p>
                </Link>
                <Link href="/it-consulting/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic technology guidance for growth</p>
                </Link>
                <Link href="/software-consulting/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">Software Consulting</h3>
                  <p className="text-sm text-foreground/60">Expert software strategy and architecture</p>
                </Link>
                <Link href="/erp-software-development/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">ERP Software Development</h3>
                  <p className="text-sm text-foreground/60">Business systems and ERP solutions</p>
                </Link>
                <Link href="/odoo-development/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">Odoo Development</h3>
                  <p className="text-sm text-foreground/60">Odoo ERP implementation and customization</p>
                </Link>
                <Link href="/healthcare-software-development/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">Healthcare Software</h3>
                  <p className="text-sm text-foreground/60">HIPAA-compliant healthcare solutions</p>
                </Link>
                <Link href="/fintech-software-development/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">Fintech Software</h3>
                  <p className="text-sm text-foreground/60">Secure financial technology solutions</p>
                </Link>
                <Link href="/it-outsourcing/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">IT Outsourcing</h3>
                  <p className="text-sm text-foreground/60">Managed IT services and dedicated teams</p>
                </Link>
                <Link href="/cloud-migration/nashville" className="p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure migration to AWS, Azure, or GCP</p>
                </Link>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4">Why Nashville Businesses Choose Syntecho</h2>
            <ul className="space-y-3 text-foreground/70">
              <li className="flex items-start gap-3"><span className="text-primary mt-1">✓</span><span><strong>Local market expertise</strong> — we understand the industries and challenges specific to Middle Tennessee.</span></li>
              <li className="flex items-start gap-3"><span className="text-primary mt-1">✓</span><span><strong>Enterprise-grade engineering</strong> — software built to scale, not limit your growth.</span></li>
              <li className="flex items-start gap-3"><span className="text-primary mt-1">✓</span><span><strong>Full code ownership</strong> — you own everything we build, no vendor lock-in.</span></li>
              <li className="flex items-start gap-3"><span className="text-primary mt-1">✓</span><span><strong>Transparent delivery</strong> — regular updates, clear timelines, predictable outcomes.</span></li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/work" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
