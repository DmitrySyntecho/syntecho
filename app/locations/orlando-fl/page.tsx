import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, Building2, Users, TrendingUp, Shield, Zap, ArrowRight, CheckCircle2, DollarSign, BarChart3 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Custom Software Development Company in Orlando, FL | Syntecho',
  description: 'Custom software development services in Orlando, Florida. We build scalable business applications for hospitality, tourism, financial services, and healthcare companies. Local team, enterprise quality.',
  keywords: 'custom software development Orlando, software developer Orlando, custom software company Orlando FL, Orlando businesses software, software development services Orlando, Orlando-based software development',
  openGraph: {
    title: 'Custom Software Development in Orlando, FL | Syntecho',
    description: 'Local custom software development for Orlando businesses — hospitality, tourism, finance, and healthcare industries.',
    type: 'website',
    url: 'https://syntecho.com/locations/orlando-fl',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why choose a local custom software development company in Orlando?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A local Orlando software development company understands the regional business landscape — the competitive pressures on hospitality and tourism businesses, the compliance requirements for healthcare and financial services, and the growth challenges specific to Central Florida. We work in your timezone, communicate face-to-face, and maintain ongoing relationships with your team. This local connection means faster decisions, fewer misalignments, and software built with Central Florida business culture in mind.',
      },
    },
    {
      '@type': 'Question',
      name: 'What industries in Orlando need custom software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Orlando businesses in hospitality and tourism (hotels, theme park vendors, vacation rental management), healthcare (clinics, practices, telehealth), financial services (insurance agents, investment firms), real estate, and business services all benefit from custom software. These industries have unique workflows that generic tools don\'t address — reservation systems, patient management, insurance quoting, property tracking, and operational efficiency systems tailored to how Orlando businesses actually work.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does custom software help Orlando businesses compete?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Custom software gives Orlando businesses operational efficiency and competitive advantage. In hospitality, it\'s seamless guest experiences and smarter revenue management. In healthcare, it\'s better patient outcomes and reduced administrative burden. In real estate, it\'s faster transactions and data-driven decisions. Software built for your specific business model eliminates workarounds, scales operations, and lets your team focus on growth rather than managing disconnected systems.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the typical timeline for custom software development in Orlando?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most Orlando custom software projects run 3-6 months depending on complexity and scope. We start with a discovery phase (1-2 weeks) to understand your business, then design the architecture, build in sprints with your feedback, and launch. Hospitality and healthcare projects often have compliance or integration requirements that extend timelines. We maintain transparent timelines and keep you informed every step.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you integrate with existing software Orlando businesses already use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We integrate custom software with existing systems like QuickBooks, Salesforce, industry-specific platforms, payment processors, and cloud services. Many Orlando businesses run on legacy systems that don\'t talk to each other — we build integrations that unify data and eliminate manual work. This means you don\'t have to rip-and-replace your current tools; we build new software that works alongside what you already have.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you handle data security for Orlando business software?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Data security is built into every custom software project from the start. We implement encryption, secure access controls, audit logging, and compliance with industry standards. For healthcare businesses (HIPAA), financial services (PCI-DSS), and other regulated industries, we design systems that meet those requirements. For Orlando businesses handling customer data, we treat security as a competitive advantage — secure software builds client trust.',
      },
    },
  ],
}

const problems = [
  {
    icon: DollarSign,
    title: 'Hospitality Revenue Is Left on the Table',
    description: 'Manual revenue management, pricing that doesn\'t adapt to demand, and integration gaps between booking, PMS, and accounting systems lose money daily.',
  },
  {
    icon: Users,
    title: 'Team Efficiency Gets Blocked by Manual Workflows',
    description: 'Orlando businesses run on spreadsheets, email chains, and disconnected tools. Automating core workflows is critical to scaling.',
  },
  {
    icon: BarChart3,
    title: 'Data Is Scattered and Decisions Are Slow',
    description: 'Financial data lives in one system, customer data in another, operational data in spreadsheets. Real-time insights are impossible.',
  },
  {
    icon: Shield,
    title: 'Compliance and Data Security Are Risky',
    description: 'Healthcare and financial services businesses need systems that meet regulatory requirements. Manual processes and generic tools put you at risk.',
  },
  {
    icon: Zap,
    title: 'Scaling Operations Feels Impossible',
    description: 'Current systems get slower as volume grows. Hiring more staff doesn\'t help if the underlying systems don\'t scale.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Disadvantage Without Modern Tools',
    description: 'Competitors with custom systems move faster, serve customers better, and run more efficiently. You\'re falling behind.',
  },
]

const solutions = [
  {
    title: 'Hospitality Management Systems',
    description: 'For Orlando hotels, resorts, and vacation rental companies, we build revenue management systems, guest experience portals, and operational workflows that integrate booking, PMS, and billing.',
  },
  {
    title: 'Healthcare Operational Software',
    description: 'Patient management, appointment scheduling, telehealth workflows, and compliance systems for Orlando healthcare practices, clinics, and telehealth providers.',
  },
  {
    title: 'Real Estate Transaction Systems',
    description: 'Deal tracking, document management, escrow integration, and buyer/seller communication platforms for Orlando real estate teams and agencies.',
  },
  {
    title: 'Financial Services Platforms',
    description: 'Insurance quoting, investment tracking, client portals, and compliance reporting for Orlando-based financial advisors and insurance agencies.',
  },
  {
    title: 'Business Operations Automation',
    description: 'Workflow automation, document management, approval processes, and team collaboration tools that eliminate manual work and reduce errors.',
  },
  {
    title: 'Data Integration and Reporting',
    description: 'Connect your scattered systems — CRM, accounting, operations, customer data — into unified dashboards with real-time insights.',
  },
]

export default function OrlandoPage() {
  return (
    <main className="bg-background">
      {/* Hero Section */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-2 mb-4 text-primary">
              <MapPin size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">Orlando, Florida</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Custom Software Development for Orlando Businesses
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl">
              We build scalable, custom software for Orlando's hospitality, healthcare, real estate, and financial services companies. Local expertise. Enterprise-grade solutions.
            </p>
            <Link href="/qualify?type=location-inquiry" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
              Get Free Estimate <ArrowRight size={20} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Challenges Orlando Businesses Face</h2>
            <p className="text-lg text-foreground/60 mb-12">Whether you're in hospitality, healthcare, real estate, or financial services, custom software solves critical inefficiencies.</p>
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

      {/* Why Orlando Matters */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Why Custom Software Matters for Orlando Businesses</h2>
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                Orlando's business landscape is unique. The hospitality and tourism industry drives much of the economy — from theme park operations to vacation rentals to convention centers. Healthcare is growing rapidly with major hospital networks, insurance companies, and telehealth startups. Real estate is competitive with development moving outward. Financial services businesses are scaling.
              </p>
              <p>
                Generic software doesn't match these workflows. A hotel's revenue management isn't the same as a healthcare clinic's patient scheduling, which isn't the same as a real estate transaction. Custom software built for Orlando's specific business needs gives you the operational edge your competitors don't have.
              </p>
              <p>
                We're a local software development company that understands Central Florida's business culture, competitive pressures, and growth challenges. We're not a distant vendor — we're in your market, we understand your customers, and we build software that moves your business forward.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Custom Software Solutions We Build for Orlando</h2>
            <p className="text-lg text-foreground/60 mb-12">Real software for real Orlando business problems.</p>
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

      {/* Services Links */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Our Expertise</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/services/custom-software-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Custom Software Development</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Web apps, internal tools, and custom platforms built for your unique workflow.</p>
              </Link>
              <Link href="/services/portal-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Portal & Dashboard Development</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Client portals, admin dashboards, and reporting interfaces for visibility and control.</p>
              </Link>
              <Link href="/services/api-integration-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">API Integration</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Connect your software systems so data flows without manual work.</p>
              </Link>
              <Link href="/services/ai-automation-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">AI & Automation</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Automate workflows and reduce manual work with AI-powered processes.</p>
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
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Ready to Build Custom Software for Your Orlando Business?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
              Let's discuss your business challenges, growth goals, and how custom software can give you a competitive advantage in Central Florida.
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
