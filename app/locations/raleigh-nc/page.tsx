import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, Building2, Users, TrendingUp, Shield, Zap, ArrowRight, CheckCircle2, DollarSign, BarChart3, Globe } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Custom Software Development for Raleigh Businesses | Syntecho',
  description: 'Custom software development services for Raleigh, North Carolina. We serve technology, SaaS, biotech, and life sciences companies — fully remote team, nationwide service.',
  keywords: 'custom software development Raleigh, software developer Raleigh NC, tech software company Raleigh, Raleigh SaaS development, software development services Raleigh, Raleigh tech companies',
  openGraph: {
    title: 'Custom Software Development in Raleigh, NC | Syntecho',
    description: 'Local custom software development for Raleigh's technology and biotech sectors.',
    type: 'website',
    url: 'https://syntecho.com/locations/raleigh-nc',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why choose a Raleigh-based software development company?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Raleigh has become a major tech hub — home to Research Triangle biotech, growing SaaS companies, and technology startups. A local Raleigh software development company understands the tech ecosystem, the pace of innovation, and the specific challenges of scaling tech companies. We work in your timezone, participate in your community, and understand the talent landscape and competitive pressures unique to Raleigh.',
      },
    },
    {
      '@type': 'Question',
      name: 'What types of software do Raleigh tech companies need?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Raleigh SaaS companies need scalable cloud platforms, real-time data processing, multi-tenant architectures, and integration ecosystems. Biotech companies need data management, research collaboration tools, regulatory compliance systems, and lab management software. Startups need rapid MVP development, scalable infrastructure, and flexible tech stacks. Each sector requires specialized expertise that generic development shops don\'t have.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you handle rapid growth and scaling requirements?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We specialize in building software for tech companies that are scaling fast. This includes architecting for performance and scalability, handling distributed systems, optimizing databases for high-volume data, and designing systems that can grow from hundreds to millions of users without rebuilding from scratch. We think about scalability from day one.',
      },
    },
    {
      '@type': 'Question',
      name: 'What about technical talent and team augmentation?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We\'re not just a vendor — we\'re part of the Raleigh tech ecosystem. We can staff dedicated teams for your project, augment your existing engineering team, or build full products. We hire locally and understand the talent market. Whether you need a dev team for your new product line or augmentation for your current team, we can scale to your needs.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have biotech and life sciences experience?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We\'ve built software for Raleigh biotech companies — research collaboration platforms, data management systems, lab information management systems (LIMS), regulatory compliance tools, and clinical trial management software. We understand HIPAA, FDA compliance, data security requirements, and the specific workflows of biotech and healthcare research.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is your technology stack?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We work across modern stacks — React, Vue, Angular for frontends; Node.js, Python, Go for backends; PostgreSQL, MongoDB, Redis for data; AWS, Google Cloud, Azure for infrastructure. We choose the right tools for each project\'s requirements, not based on preference. For Raleigh SaaS and tech companies, we prioritize scalability, performance, security, and maintainability.',
      },
    },
  ],
}

const problems = [
  {
    icon: DollarSign,
    title: 'Funding Demands Fast Execution',
    description: 'Investors want rapid MVP development, quick feature delivery, and proof of product-market fit. Slow development burns runway.',
  },
  {
    icon: Users,
    title: 'Scaling Tech Is Complex',
    description: 'Building for 100 users is different from building for 100,000. Architecture decisions made early affect scalability for years.',
  },
  {
    icon: BarChart3,
    title: 'Data and Compliance Are Critical',
    description: 'SaaS and biotech need robust data security, regulatory compliance, and audit trails. Cutting corners here creates liability.',
  },
  {
    icon: Shield,
    title: 'Security and Privacy Are Table Stakes',
    description: 'Enterprise customers, regulatory requirements, and data sensitivity mean security architecture must be designed in from the start.',
  },
  {
    icon: Zap,
    title: 'Integration Complexity Grows Fast',
    description: 'As your product ecosystem expands, connecting to third-party services, APIs, and customer systems becomes a major development burden.',
  },
  {
    icon: TrendingUp,
    title: 'Talent Market Is Competitive',
    description: 'Finding experienced developers in Raleigh is challenging. Building your team and retaining engineers requires the right culture and technology.',
  },
]

const solutions = [
  {
    title: 'SaaS Platform Development',
    description: 'Cloud-native, multi-tenant SaaS platforms built for scale. We handle infrastructure, security, data architecture, and integration ecosystems.',
  },
  {
    title: 'Biotech & Life Sciences Software',
    description: 'Research collaboration, LIMS, clinical trial management, regulatory compliance — software built for biotech workflows and FDA/HIPAA requirements.',
  },
  {
    title: 'MVP and Rapid Development',
    description: 'Fast MVP development for startups and funded companies. We move quickly without cutting corners on architecture or security.',
  },
  {
    title: 'Data Engineering and ML Integration',
    description: 'Real-time data processing, machine learning pipelines, analytics infrastructure, and data-driven product features.',
  },
  {
    title: 'API-First Architecture',
    description: 'Flexible, extensible APIs that support integrations, partnerships, and ecosystem growth without architectural rewrites.',
  },
  {
    title: 'Team Augmentation and Staffing',
    description: 'Dedicated development teams, team augmentation, and technical leadership for Raleigh tech companies at any stage.',
  },
]

export default function RaleighPage() {
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-2 mb-4 text-primary">
              <Globe size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">Remote Development for Raleigh</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Custom Software Development for Raleigh Tech Companies
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl">
              We build scalable SaaS platforms, biotech software, and enterprise applications for Raleigh's tech and innovation companies. U.S.-based remote team, enterprise-grade solutions, direct communication.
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
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Challenges Raleigh Tech Companies Face</h2>
            <p className="text-lg text-foreground/60 mb-12">From SaaS startups to biotech companies, tech businesses need software that scales, performs, and meets regulatory requirements.</p>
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

      {/* Why Raleigh Tech Matters */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Why Custom Software Matters for Raleigh Tech</h2>
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                Raleigh has become one of America's premier tech hubs. The Research Triangle attracts biotech, SaaS, and software companies. The talent market is competitive, the pace of innovation is fast, and funding is increasingly available for promising startups and emerging companies.
              </p>
              <p>
                In this environment, your software is your product. It needs to be scalable, secure, performant, and compliant. It needs to handle growth from MVP to enterprise without architectural rewrites. It needs to integrate with ecosystem partners and support your business model as you evolve.
              </p>
              <p>
                We're a Raleigh-based software development company with deep expertise in SaaS, biotech, and tech startups. We understand the specific challenges, growth trajectories, and technical requirements of Raleigh's tech ecosystem. We're not remote vendors — we're part of your community, active in the local tech scene, and invested in Raleigh's continued growth as a tech center.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Software Solutions for Raleigh Tech Companies</h2>
            <p className="text-lg text-foreground/60 mb-12">We specialize in the tech and innovation challenges Raleigh companies face.</p>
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
                <p className="text-foreground/60">SaaS platforms, web apps, and tech solutions built for scale and performance.</p>
              </Link>
              <Link href="/services/api-integration-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">API & Integration Services</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Build ecosystem integrations, partnerships, and flexible APIs for product expansion.</p>
              </Link>
              <Link href="/services/portal-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Dashboards & Analytics</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Real-time dashboards, analytics infrastructure, and data visualization for insights.</p>
              </Link>
              <Link href="/services/ai-automation-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">AI & Machine Learning</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">ML pipelines, AI features, data engineering, and intelligent systems.</p>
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
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Ready to Build Your Next Product?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
              Let's discuss your product roadmap, technical requirements, and how custom software can accelerate your growth.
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
