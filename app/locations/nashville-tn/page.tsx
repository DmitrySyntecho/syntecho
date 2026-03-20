import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, Music, Stethoscope, Users, TrendingUp, Shield, Zap, ArrowRight, CheckCircle2, DollarSign, BarChart3, Globe } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Custom Software Development for Nashville Businesses | Syntecho',
  description: 'Custom software development services for Nashville, Tennessee. We serve entertainment, music, healthcare, and creative industry companies — fully remote team, nationwide service.',
  keywords: 'custom software development Nashville, software developer Nashville TN, entertainment software Nashville, healthcare software Nashville, Nashville-based software development, software development services Nashville',
  openGraph: {
    title: 'Custom Software Development in Nashville, TN | Syntecho',
    description: 'Local custom software development for Nashville's entertainment, healthcare, and media industries.',
    type: 'website',
    url: 'https://syntecho.com/locations/nashville-tn',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why choose Syntecho for custom software development in Nashville?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We specialize in enterprise custom software for Nashville-based entertainment, music, healthcare, and creative companies. We understand your industry challenges and build software that drives innovation and growth. As a fully remote, U.S.-based firm, we offer flexible engagement, clear communication, and dedicated expertise without the overhead of local staffing.',
      },
    },
    {
      '@type': 'Question',
      name: 'What software do Nashville entertainment and music companies need?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Music and entertainment companies need royalty management, distribution platforms, collaboration tools, content management, and fan engagement systems. Recording studios need session management and production workflow software. Event companies need ticketing, promotion, and attendee management. Healthcare providers need patient management, telemedicine, and practice management. Each industry has unique requirements that generic software doesn\'t address.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build software for the music industry?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We\'ve built software for Nashville music and entertainment companies — royalty tracking systems, distribution management, artist collaboration platforms, streaming integrations, rights management, and fan engagement tools. We understand music industry workflows, licensing complexity, and the technical infrastructure needed to support music production and distribution.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have healthcare software experience for Nashville practices?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We\'ve built healthcare software for Nashville clinics, practices, and telehealth providers — patient management systems, appointment scheduling, EHR integration, telemedicine platforms, and practice management tools. We understand HIPAA compliance, healthcare workflows, and the specific needs of Nashville medical practices.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you handle creative industry and media workflows?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Creative workflows are different from traditional business software. We build systems that support collaboration, content management, asset organization, rights tracking, and distribution. We understand the tools creative professionals use and how to build software that integrates with existing workflows in entertainment, music, video production, and media.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is your development timeline for Nashville businesses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most Nashville software projects run 3-6 months depending on scope. We start with discovery to understand your workflows, design the solution, build in sprints with your feedback, and launch. Creative industry projects often involve multiple stakeholder perspectives and content integration, which we factor into our timeline. We maintain clear communication throughout the project.',
      },
    },
  ],
}

const problems = [
  {
    icon: DollarSign,
    title: 'Royalty and Revenue Tracking Is Complex',
    description: 'Music companies struggle with accurate royalty calculations, multi-party splits, and revenue distribution. Manual processes are error-prone and costly.',
  },
  {
    icon: Users,
    title: 'Collaboration Across Time Zones and Teams Is Fragmented',
    description: 'Music and entertainment teams work remotely across Nashville and globally. Existing tools don\'t support the creative workflow or content collaboration.',
  },
  {
    icon: BarChart3,
    title: 'Content and Asset Management Is Scattered',
    description: 'Multiple versions of content, unclear asset ownership, and difficulty tracking rights and usage across projects.',
  },
  {
    icon: Shield,
    title: 'Healthcare Compliance and Patient Privacy Are Risks',
    description: 'Nashville healthcare providers need systems that meet HIPAA requirements and handle patient data securely. Legacy systems create compliance risk.',
  },
  {
    icon: Zap,
    title: 'Distribution and Fan Engagement Are Disconnected',
    description: 'Music and entertainment companies use multiple platforms for distribution, promotion, and fan engagement. No unified view of audience or performance.',
  },
  {
    icon: TrendingUp,
    title: 'Scaling Creative Operations Requires Better Systems',
    description: 'As Nashville music and entertainment businesses grow, manual processes become unsustainable. You need systems that scale with your business.',
  },
]

const solutions = [
  {
    title: 'Music and Entertainment Platforms',
    description: 'Royalty management, distribution integration, collaboration tools, rights tracking, and fan engagement systems for Nashville music and entertainment companies.',
  },
  {
    title: 'Healthcare Management Software',
    description: 'Patient management, appointment scheduling, telemedicine, EHR integration, and practice management for Nashville healthcare providers and clinics.',
  },
  {
    title: 'Content and Asset Management',
    description: 'Organize, track, and manage creative content, media assets, rights, and usage across production and distribution.',
  },
  {
    title: 'Collaboration and Workflow Tools',
    description: 'Real-time collaboration, feedback systems, version control, and creative workflows for distributed teams.',
  },
  {
    title: 'Audience and Fan Engagement',
    description: 'Fan engagement platforms, event management, ticketing, promotion tracking, and audience analytics for entertainment companies.',
  },
  {
    title: 'Telemedicine and Virtual Care',
    description: 'HIPAA-compliant telemedicine platforms, virtual appointments, and remote patient monitoring for Nashville healthcare providers.',
  },
]

export default function NashvillePage() {
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-2 mb-4 text-primary">
              <Globe size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">Remote Development for Nashville</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Custom Software for Nashville's Creative and Healthcare Industries
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl">
              We build software for music, entertainment, media, and healthcare companies. U.S.-based remote team, enterprise-grade solutions, direct communication.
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
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Challenges Nashville Businesses Face</h2>
            <p className="text-lg text-foreground/60 mb-12">Whether you're in music, entertainment, healthcare, or creative industries, generic software doesn't support your workflows.</p>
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

      {/* Why Nashville Matters */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Why Custom Software Matters for Nashville</h2>
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                Nashville is more than country music — it's a hub for entertainment, music production, healthcare innovation, and media. Music and entertainment companies need software built for creative collaboration, rights management, and audience engagement. Healthcare providers need systems that are secure, compliant, and designed for patient care.
              </p>
              <p>
                We're a Nashville-based software development company with experience in both creative industries and healthcare. We understand music industry workflows, entertainment business models, healthcare regulations, and the specific challenges Nashville businesses face. We're part of your community and invested in supporting Nashville's creative and healthcare sectors.
              </p>
              <p>
                Custom software built for Nashville's unique industries gives you a competitive advantage — whether you're in music, entertainment, healthcare, or media, software tailored to your workflow is a game-changer.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Custom Software Solutions for Nashville</h2>
            <p className="text-lg text-foreground/60 mb-12">Industry-specific software for creative and healthcare businesses.</p>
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
            <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/services/custom-software-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Custom Software Development</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Music, entertainment, and healthcare software built for Nashville's unique industries.</p>
              </Link>
              <Link href="/services/portal-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Portals & Collaboration Tools</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Secure patient portals, artist collaboration platforms, and audience engagement systems.</p>
              </Link>
              <Link href="/services/api-integration-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Integration & Distribution</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Integrate with streaming platforms, healthcare systems, and distribution networks.</p>
              </Link>
              <Link href="/services/ai-automation-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Automation & Analytics</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Automate workflows, track royalties, and analyze audience engagement and healthcare metrics.</p>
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
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Ready to Build Better Software for Your Nashville Business?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
              Let's discuss how custom software can improve your workflows, streamline operations, and support your growth.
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
