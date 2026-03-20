import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, TrendingUp, Zap, Users, Shield, BarChart3, ArrowRight, CheckCircle2, DollarSign, Building2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Custom Software Development Company in Salt Lake City, UT | Syntecho',
  description: 'Custom software development for Salt Lake City finance, tech, outdoor recreation, and energy companies. Scalable solutions for growing businesses.',
  keywords: 'custom software development Salt Lake City, software developer Salt Lake City UT, fintech Salt Lake City, software company Salt Lake City, Salt Lake City-based software development, software development services Salt Lake City',
  openGraph: {
    title: 'Custom Software Development in Salt Lake City, UT | Syntecho',
    description: 'Local custom software development for Salt Lake City's finance, technology, and outdoor recreation sectors.',
    type: 'website',
    url: 'https://syntecho.com/locations/salt-lake-city-ut',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why choose a Salt Lake City software development company?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Salt Lake City is a major hub for finance, fintech, technology, and outdoor recreation companies. A local Salt Lake City software development company understands the regional business landscape — the financial services ecosystem, tech startup culture, and the operational challenges of outdoor recreation and energy companies. We work in your market and understand your growth trajectory.',
      },
    },
    {
      '@type': 'Question',
      name: 'What software do Salt Lake City finance and fintech companies need?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Wealth management firms need portfolio management systems, advisor tools, and client portals. Investment companies need trading systems, compliance tracking, and reporting. Insurance agencies need policy management and claims automation. Fintech startups need scalable platforms that handle transactions, compliance, and integrations. Each has unique regulatory and operational requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build software for outdoor recreation and tourism companies?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We\'ve built software for Salt Lake City outdoor recreation companies — resort management systems, activity booking platforms, equipment rental systems, guide scheduling, and adventure tourism management. We understand the seasonal nature of the business, multi-location operations, and the customer experience challenges of outdoor recreation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have experience with financial services compliance and security?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We\'ve built software for Salt Lake City financial services companies that meets SEC, FINRA, and other regulatory requirements. We understand compliance, audit trails, data security, and the strict standards required for handling financial data. Compliance is built into our architecture from the start, not an afterthought.',
      },
    },
    {
      '@type': 'Question',
      name: 'What about integration with fintech platforms and financial institutions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We integrate with financial platforms, banking APIs, trading systems, compliance software, and payment processors. Salt Lake City fintech and financial companies often need seamless connectivity with external systems — we build those integrations and handle the security and compliance requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you scale software for rapidly growing Salt Lake City companies?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Salt Lake City has many high-growth companies. We architect software to scale from startup to enterprise — handling growth in users, transactions, data volume, and complexity without requiring rebuilds. We think about scalability and performance from day one.',
      },
    },
  ],
}

const problems = [
  {
    icon: DollarSign,
    title: 'Financial Compliance and Regulatory Burden',
    description: 'Salt Lake City finance companies face complex compliance requirements. Manual compliance tracking creates risk. Software must handle audit trails, reporting, and regulatory requirements.',
  },
  {
    icon: Users,
    title: 'Client and Advisor Management Is Fragmented',
    description: 'Wealth managers and advisors use multiple disconnected systems. No unified view of client data, portfolio performance, or advisor productivity.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Reporting and Visibility Is Missing',
    description: 'Leadership lacks real-time dashboards for performance, risk, compliance, and operations. Reports are assembled manually and always out-of-date.',
  },
  {
    icon: Shield,
    title: 'Data Security and Fraud Prevention Are Risks',
    description: 'Financial and sensitive data needs robust security. Outdated systems create vulnerability. Your reputation depends on data protection.',
  },
  {
    icon: Zap,
    title: 'Growth Strains Legacy Systems',
    description: 'Salt Lake City companies growing fast hit system limits. Legacy software doesn\'t scale. You need modern infrastructure built for growth.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Disadvantage Without Modern Tools',
    description: 'Competitors with modern platforms move faster, serve clients better, and operate more efficiently. You\'re falling behind without software upgrades.',
  },
]

const solutions = [
  {
    title: 'Wealth Management and Financial Planning',
    description: 'Portfolio management, advisor dashboards, client portals, compliance reporting, and performance analytics for wealth management firms.',
  },
  {
    title: 'Investment and Trading Systems',
    description: 'Trading platforms, portfolio tracking, compliance monitoring, regulatory reporting, and integration with market data sources.',
  },
  {
    title: 'Insurance and Risk Management',
    description: 'Policy management, claims automation, underwriting workflows, compliance, and customer portals for insurance companies and agencies.',
  },
  {
    title: 'Outdoor Recreation and Resort Management',
    description: 'Activity booking, equipment rental, guide scheduling, resort management, and guest experience systems for outdoor recreation businesses.',
  },
  {
    title: 'Real-Time Dashboards and Analytics',
    description: 'Financial dashboards, compliance monitoring, performance analytics, and business intelligence built for finance and energy companies.',
  },
  {
    title: 'Integration and Data Architecture',
    description: 'Connect financial systems, banking APIs, market data, and enterprise platforms. Real-time data flow across your organization.',
  },
]

export default function SaltLakeCityPage() {
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-2 mb-4 text-primary">
              <MapPin size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">Salt Lake City, Utah</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Custom Software Development for Salt Lake City Finance and Tech
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl">
              We build compliance-ready financial software, scalable tech platforms, and specialized solutions for Salt Lake City's finance, tech, and outdoor recreation sectors.
            </p>
            <Link href="/qualify?type=location-inquiry" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
              Get Free Estimate <ArrowRight size={20} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Problems */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Challenges Salt Lake City Businesses Face</h2>
            <p className="text-lg text-foreground/60 mb-12">From finance to tech to outdoor recreation, Salt Lake City companies need software that's compliant, scalable, and competitive.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {problems.map((problem, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 p-3 rounded-lg bg-primary/10">
                    <problem.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{problem.title}</h3>
                    <p className="text-foreground/60">{problem.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Salt Lake City Matters */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Why Custom Software Matters for Salt Lake City</h2>
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                Salt Lake City has emerged as a major center for finance, fintech, and technology. Wealth management firms, investment companies, insurance agencies, and fintech startups call Salt Lake City home. The outdoor recreation industry is significant — resorts, adventure tourism, and recreation companies serve millions of visitors. Energy companies operate across the region.
              </p>
              <p>
                Each of these sectors has unique software requirements. Finance and fintech need compliance, security, real-time data, and regulatory infrastructure. Outdoor recreation needs booking systems, multi-location management, and customer experience optimization. Energy companies need operations management and data analytics. Generic software doesn't serve these needs.
              </p>
              <p>
                We're a Salt Lake City-based software development company with deep expertise in finance, fintech, tech startups, and outdoor recreation. We understand the regulatory landscape, market pressures, and growth challenges specific to Salt Lake City. We're part of your business community and invested in helping Salt Lake City companies compete and grow.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Custom Software Solutions for Salt Lake City</h2>
            <p className="text-lg text-foreground/60 mb-12">Built for finance, tech, and outdoor recreation industries.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="p-6 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all">
                  <h3 className="text-xl font-semibold text-foreground mb-3">{solution.title}</h3>
                  <p className="text-foreground/60">{solution.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Our Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/services/custom-software-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Custom Software Development</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Financial platforms, investment systems, and tech solutions built for Salt Lake City companies.</p>
              </Link>
              <Link href="/services/portal-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Dashboards & Analytics</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Real-time financial dashboards, compliance monitoring, and performance analytics.</p>
              </Link>
              <Link href="/services/api-integration-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Financial Integration</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Connect to banking APIs, market data, trading systems, and compliance platforms.</p>
              </Link>
              <Link href="/services/ai-automation-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Automation & Compliance</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Workflow automation, compliance tracking, and regulatory reporting.</p>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Frequently Asked Questions</h2>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
          </FadeIn>
          <div className="space-y-6">
            {faqSchema.mainEntity.map((item: any, i: number) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="border border-border/50 rounded-lg p-6 hover:border-primary/30 transition-colors">
                  <h3 className="text-lg font-semibold text-foreground mb-3 flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-1" />
                    {item.name}
                  </h3>
                  <p className="text-foreground/70 ml-8 leading-relaxed">{item.acceptedAnswer.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-primary/2 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Ready to Build Competitive Software?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
              Let's discuss how custom software can give your Salt Lake City business a competitive advantage and support your growth.
            </p>
            <Link href="/qualify?type=location-inquiry" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
              Schedule Free Consultation <ArrowRight size={20} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
