import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, Building2, Users, TrendingUp, Shield, Zap, ArrowRight, CheckCircle2, DollarSign, BarChart3, Globe } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Custom Software Development Company in West Palm Beach, FL | Syntecho',
  description: 'Local custom software development in West Palm Beach, Florida. Serving South Florida including Boca Raton, Fort Lauderdale, and Miami. Enterprise software for finance, healthcare, real estate, and hospitality.',
  keywords: 'custom software development West Palm Beach, software development company West Palm Beach FL, software developer Boca Raton, custom software Fort Lauderdale, software development Miami, South Florida software development, West Palm Beach-based software company',
  openGraph: {
    title: 'Custom Software Development in West Palm Beach, FL | Syntecho',
    description: 'Local software development company serving West Palm Beach, South Florida. On-site consultations, local team, enterprise solutions.',
    type: 'website',
    url: 'https://syntecho.com/locations/west-palm-beach-fl',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do you have a physical office in West Palm Beach?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, we maintain a local presence in West Palm Beach, Florida, serving the South Florida region including Boca Raton, Fort Lauderdale, and Miami. Our team is available for in-person consultations, site visits, and ongoing collaboration with your team. We understand the West Palm Beach business landscape, local market dynamics, and the specific needs of South Florida enterprises.',
      },
    },
    {
      '@type': 'Question',
      name: 'What industries does Syntecho serve in South Florida?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We specialize in software development for South Florida industries: financial services and wealth management (a major sector in West Palm Beach), real estate development and property management, healthcare systems and medical practices, hospitality and leisure, marine and maritime businesses, and professional services firms. We understand the unique challenges of each sector and build software that drives efficiency and growth.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can we meet in person for software development consultations?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely. As a West Palm Beach-based software development company, we offer in-person consultations at your office or at our location. Meeting face-to-face during project planning allows us to deeply understand your business processes, culture, and goals. We also schedule regular check-ins and progress reviews with your team throughout development.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the typical project timeline for custom software in West Palm Beach?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Project timelines vary based on scope. A small project might take 8-12 weeks, a mid-size enterprise system 16-24 weeks, and complex systems 6-12 months or longer. Being local means we can schedule frequent touchpoints, adjust timelines responsively, and ensure your team is never wondering about progress.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you support ongoing maintenance and updates after launch?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. As a local software development firm, we provide ongoing support, maintenance, feature enhancements, and infrastructure management. We treat your software as a living system and partner with you long-term, not just at launch. Our support team is accessible during South Florida business hours and responds quickly to issues.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does local software development compare to outsourcing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Local development offers direct communication, timezone alignment, in-person collaboration, cultural fit, and accountability. You work with the same team throughout the project, attend code reviews, and have visibility into every phase. We're invested in South Florida success and build lasting relationships with clients.',
      },
    },
  ],
}

export default function WestPalmBeachPage() {
  return (
    <main className="w-full bg-background">
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-br from-primary/10 via-background to-background px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-semibold text-primary mb-6">
                <MapPin size={16} />
                Local Software Development Company
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Custom Software Development in West Palm Beach, Florida
            </h1>

            <p className="text-xl text-foreground/70 mb-4 text-balance leading-relaxed">
              Local software development company serving South Florida — West Palm Beach, Boca Raton, Fort Lauderdale, and Miami. Enterprise custom software for financial services, real estate, healthcare, and hospitality.
            </p>

            <p className="text-lg text-foreground/60 mb-8 text-balance">
              We're based in West Palm Beach. In-person consultations, local team, same timezone collaboration.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/qualify?type=software-consulting"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all"
              >
                Schedule Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* South Florida Coverage */}
      <section className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Serving All of South Florida
            </h2>
            <p className="text-lg text-foreground/70 mb-12 text-balance">
              Based in West Palm Beach, we serve the entire South Florida region with local expertise and presence.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {[
                { city: 'West Palm Beach', description: 'Our headquarters and primary office location' },
                { city: 'Boca Raton', description: 'Vibrant business community and financial center' },
                { city: 'Fort Lauderdale', description: 'Maritime and hospitality hub' },
                { city: 'Miami', description: 'International business and tech ecosystem' },
              ].map((location, idx) => (
                <div key={idx} className="flex items-start gap-4 p-6 bg-background border border-border rounded-lg">
                  <MapPin size={24} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{location.city}</h3>
                    <p className="text-foreground/70">{location.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Key Problems */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              West Palm Beach Business Challenges We Solve
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Financial Services Complexity',
                  description: 'Wealth management firms, investment advisors, and financial services companies need sophisticated systems for portfolio tracking, client management, regulatory compliance, and reporting.',
                  icon: DollarSign,
                },
                {
                  title: 'Real Estate Operations',
                  description: 'Property developers and management companies struggle with multi-property tracking, tenant management, maintenance workflows, and financial reporting across portfolios.',
                  icon: Building2,
                },
                {
                  title: 'Healthcare Coordination',
                  description: 'Medical practices, clinics, and healthcare networks need patient management systems, appointment scheduling, billing integration, and HIPAA-compliant data handling.',
                  icon: Shield,
                },
                {
                  title: 'Hospitality Efficiency',
                  description: 'Hotels, resorts, and hospitality businesses need reservation systems, guest management, staff coordination, and revenue optimization software.',
                  icon: Users,
                },
                {
                  title: 'Marine & Logistics',
                  description: 'Maritime businesses, yacht management, and logistics companies need specialized tracking, maintenance, crew management, and port coordination systems.',
                  icon: Globe,
                },
                {
                  title: 'Scalable Systems',
                  description: 'Growing South Florida companies need software that scales with them—from initial launch through rapid growth, without rearchitecting.',
                  icon: TrendingUp,
                },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="flex gap-4">
                    <Icon size={24} className="text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-foreground/70">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Our Software Development Services
            </h2>

            <div className="space-y-8">
              {[
                {
                  title: 'Enterprise Custom Software',
                  description: 'Built specifically for your West Palm Beach business processes. Financial systems, property management platforms, healthcare workflows, and hospitality operations — all designed for your exact needs.',
                },
                {
                  title: 'API Integration & System Connectivity',
                  description: 'Connect your legacy systems with modern tools. Integrate with accounting software, CRMs, payment processors, and industry-specific platforms.',
                },
                {
                  title: 'Mobile & Web Applications',
                  description: 'Responsive web apps and native mobile solutions for your team and customers. iOS, Android, and progressive web apps that work seamlessly.',
                },
                {
                  title: 'AI & Automation',
                  description: 'Intelligent workflows, predictive analytics, and automation to reduce manual work and unlock insights from your data.',
                },
                {
                  title: 'Data & Business Intelligence',
                  description: 'Real-time dashboards, reporting systems, and analytics platforms that turn operational data into actionable business insights.',
                },
                {
                  title: 'Ongoing Support & Maintenance',
                  description: 'As a local West Palm Beach firm, we provide continuous support, updates, feature development, and infrastructure management.',
                },
              ].map((service, idx) => (
                <div key={idx} className="flex gap-4">
                  <CheckCircle2 size={24} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                    <p className="text-foreground/70">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Local Advantage */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Why Work With a Local West Palm Beach Software Company
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'In-Person Collaboration',
                  description: 'Meet at our West Palm Beach office or yours. Code reviews, planning sessions, and strategic discussions happen face-to-face.',
                },
                {
                  title: 'Timezone Alignment',
                  description: 'No delays from offshore time zone differences. Same business hours, responsive communication, immediate problem-solving.',
                },
                {
                  title: 'Local Market Knowledge',
                  description: 'We understand South Florida industries, business culture, regulatory environment, and competitive landscape.',
                },
                {
                  title: 'Accountability & Relationships',
                  description: 'We're part of the West Palm Beach community. Long-term partnerships built on trust, results, and shared success.',
                },
                {
                  title: 'Dedicated Team',
                  description: 'Your project works with the same local team from discovery through launch and beyond. No constant turnover.',
                },
                {
                  title: 'Responsive Support',
                  description: 'Issues and questions are handled by the same team that built your software. Fast resolution, deep context.',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <Zap size={24} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-foreground/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: 'Do you have a physical office in West Palm Beach?',
                  a: 'Yes, we maintain a local presence in West Palm Beach, Florida. Our team is available for in-person consultations, site visits, and ongoing collaboration with your team.',
                },
                {
                  q: 'What industries do you serve in South Florida?',
                  a: 'We specialize in financial services, real estate, healthcare, hospitality, marine & maritime, and professional services — the key sectors driving South Florida economy.',
                },
                {
                  q: 'Can we meet in person for consultations?',
                  a: 'Absolutely. In-person consultations allow us to understand your business deeply. We meet at your office, our West Palm Beach location, or elsewhere convenient.',
                },
                {
                  q: 'What is the typical project timeline?',
                  a: 'It depends on scope. Small projects typically take 8-12 weeks, mid-size enterprise systems 16-24 weeks, and complex systems 6-12+ months.',
                },
                {
                  q: 'Do you provide ongoing support after launch?',
                  a: 'Yes. We provide maintenance, updates, feature enhancements, and support — treating your software as a long-term partnership.',
                },
                {
                  q: 'How much does custom software cost?',
                  a: 'Cost varies based on complexity and scope. Use our cost estimator tool for a preliminary range, or schedule a consultation to discuss your specific project.',
                },
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-background border border-border rounded-lg">
                  <h3 className="text-lg font-semibold text-foreground mb-3">{item.q}</h3>
                  <p className="text-foreground/70">{item.a}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">
              Ready to Build Custom Software for Your South Florida Business?
            </h2>

            <p className="text-lg text-foreground/70 mb-10 text-balance">
              Let's discuss your project goals, business challenges, and how custom software can drive growth. Schedule a free consultation with our West Palm Beach team.
            </p>

            <Link
              href="/qualify?type=software-consulting"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all"
            >
              Schedule Your Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </main>
  )
}
