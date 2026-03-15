import Link from 'next/link'
import { ArrowRight, Zap, FileText, Users, Shield, Workflow } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBgDark } from '@/components/decorative-bg-dark'
import { ServiceMenuCard } from './service-menu-card'

export const metadata = {
  title: 'Services Menu - Complete Pricing & Timeline | Syntecho',
  description: 'Browse our complete service menu with transparent pricing, timelines, and scope. From business systems engineering to custom software development and AI automation.',
  keywords: 'software development services, business systems, custom software, automation, integration, pricing, timeline',
}

/* ────────────────────────────────────────────
   SERVICES DATA
   ──────────────────────────────────────────── */

const servicesMenuData = [
  {
    id: 'business-systems',
    iconName: 'Cog',
    title: 'Business Systems Engineering',
    tagline: 'Unify Your Tech Stack',
    color: 'oklch(0.72 0.15 195)',
    bgColor: 'oklch(0.72 0.15 195 / 0.15)',
    description: 'Audit, architect, and integrate your CRM, billing, operations, and data systems into a cohesive engine that eliminates silos and automates workflows.',
    highlights: [
      'Systems audit and architecture',
      'CRM design and optimization',
      'Data pipeline engineering',
      'Tool consolidation strategy',
      'Process documentation'
    ],
    deliverables: [
      'Systems audit report',
      'Architecture documentation',
      'Integration roadmap',
      'Process flows',
      'Training materials'
    ],
    timeline: '8-16 weeks',
    startingPrice: '$35k',
    bestFor: 'Growing companies with disconnected tools and manual processes',
    includes: [
      'Discovery and audit (2 weeks)',
      'Architecture design (3-4 weeks)',
      'Implementation (3-4 weeks)',
      'Testing and optimization (2 weeks)',
      '30 days of support'
    ],
    href: '/services/business-systems-engineering',
  },
  {
    id: 'custom-software',
    iconName: 'Code',
    title: 'Custom Software Development',
    tagline: 'Build Your Competitive Edge',
    color: 'oklch(0.58 0.23 290)',
    bgColor: 'oklch(0.58 0.23 290 / 0.15)',
    description: 'Web applications, SaaS platforms, and internal tools built with modern architecture. From concept through scale, we deliver production-ready code.',
    highlights: [
      'Web applications',
      'SaaS platforms',
      'Internal tools',
      'E-commerce solutions',
      'Mobile-responsive design'
    ],
    deliverables: [
      'MVP or full product',
      'Source code repository',
      'Technical documentation',
      'Deployment setup',
      'User training'
    ],
    timeline: '12-24 weeks (MVP)',
    startingPrice: '$50k',
    bestFor: 'Companies launching new products or building competitive advantages',
    includes: [
      'Requirements gathering',
      'Design and prototyping',
      'Development sprints',
      'QA and testing',
      '60 days post-launch support'
    ],
    href: '/services/custom-software-development-services',
  },
  {
    id: 'automation',
    iconName: 'Workflow',
    title: 'API Integration Services',
    tagline: 'Eliminate Manual Work',
    color: 'oklch(0.72 0.19 145)',
    bgColor: 'oklch(0.72 0.19 145 / 0.15)',
    description: 'API integrations, workflow automation, and AI-powered processes that eliminate manual data entry, reduce errors, and keep your stack synchronized.',
    highlights: [
      'API integrations',
      'Workflow automation',
      'AI process automation',
      'Data synchronization',
      'Error handling & monitoring'
    ],
    deliverables: [
      'Integration architecture',
      'Automation workflows',
      'Monitoring dashboard',
      'Documentation',
      'Runbooks'
    ],
    timeline: '4-12 weeks',
    startingPrice: '$15k',
    bestFor: 'Teams losing hours to manual data entry and repetitive tasks',
    includes: [
      'Process mapping (1-2 weeks)',
      'Integration development (2-4 weeks)',
      'Testing and optimization (1 week)',
      'Deployment and monitoring (1 week)',
      '30 days support'
    ],
    href: '/services/api-integration-services',
  },
  {
    id: 'portal-development',
    iconName: 'LayoutDashboard',
    title: 'Portal Development Services',
    tagline: 'Empower Your Users',
    color: 'oklch(0.75 0.18 60)',
    bgColor: 'oklch(0.75 0.18 60 / 0.15)',
    description: 'Client portals, admin dashboards, and analytics interfaces that provide real-time visibility, self-service capabilities, and data-driven insights.',
    highlights: [
      'Client self-service portals',
      'Admin dashboards',
      'Analytics and reporting',
      'Real-time data displays',
      'Mobile-responsive UI'
    ],
    deliverables: [
      'Portal or dashboard application',
      'Custom reports',
      'User access management',
      'Performance optimizations',
      'Integration with backend'
    ],
    timeline: '6-14 weeks',
    startingPrice: '$25k',
    bestFor: 'Businesses wanting to give customers and teams visibility into operations',
    includes: [
      'Requirements and design',
      'Frontend development',
      'Backend integration',
      'Testing and refinement',
      'Deployment and 30 days support'
    ],
    href: '/services/portal-development-services',
  },
  {
    id: 'ai-automation',
    iconName: 'Headphones',
    title: 'AI Automation Services',
    tagline: 'Keep Systems Running Strong',
    color: 'oklch(0.7 0.19 340)',
    bgColor: 'oklch(0.7 0.19 340 / 0.15)',
    description: 'Ongoing monitoring, performance optimization, security hardening, and dedicated engineering support to keep your systems reliable and scalable.',
    highlights: [
      '24/7 monitoring and alerts',
      'Performance optimization',
      'Security audits and patches',
      'Scaling infrastructure',
      'Incident response'
    ],
    deliverables: [
      'Monitoring dashboard',
      'Performance reports',
      'Security audit reports',
      'Infrastructure recommendations',
      'Incident logs'
    ],
    timeline: 'Ongoing',
    startingPrice: '$3k-$10k/month',
    bestFor: 'Companies needing proactive support, peace of mind, and continuous improvement',
    includes: [
      ' 24/7 uptime monitoring',
      'Weekly performance reviews',
      'Monthly security audits',
      'On-call support team',
      'Infrastructure optimization'
    ],
    href: '/services/ai-automation-services',
  },
]

/* ────────────────────────────────────────────
   PAGE
   ──────────────────────────────────────────── */

export default function ServicesMenuPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Services Menu</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Choose the services that{' '}
              <span className="gradient-text">fit your growth</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              From business systems to custom software, explore our full menu of engineering services
              with transparent timelines, pricing, and scope.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-24">
        <DecorativeBgDark variant="workflows" opacity={0.2} />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Filter Info */}
          <FadeIn className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/30 bg-card/50 px-4 py-2 text-sm text-foreground/70">
              <Zap className="h-4 w-4 text-primary" />
              Hover or tap cards to see what&apos;s included
            </div>
          </FadeIn>

          {/* Services Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {servicesMenuData.map((service, index) => (
              <FadeIn key={service.id} delay={index * 80}>
                <ServiceMenuCard service={service} />
              </FadeIn>
            ))}
          </div>

          {/* Bottom note */}
          <FadeIn delay={servicesMenuData.length * 80} className="mt-16 rounded-2xl border border-border/30 bg-card/30 p-8 text-center">
            <FileText className="h-6 w-6 mx-auto mb-3 text-primary" />
            <p className="text-sm text-foreground/70 mb-4">
              Each service can be customized and combined based on your specific needs and roadmap.
            </p>
            <p className="text-xs text-foreground/50">
              Pricing shown are starting points. Final scope and investment determined during discovery.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
              Questions About Our Services?
            </h2>
            <p className="text-foreground/60 text-lg">
              Let&apos;s have a conversation about what you need
            </p>
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                question: 'How do you determine which services I need?',
                answer: 'We start with a discovery call and systems audit to understand your challenges, goals, and current setup. Then we recommend a tailored roadmap.',
                icon: Users
              },
              {
                question: 'Can I combine multiple services?',
                answer: 'Absolutely. Most growing companies benefit from a combination (e.g., systems engineering + automation). We create integrated roadmaps.',
                icon: Workflow
              },
              {
                question: 'What if I\'m not sure about the full scope?',
                answer: 'We offer a paid discovery engagement to deeply analyze your needs and create a clear implementation roadmap before full commitment.',
                icon: FileText
              },
              {
                question: 'Do you offer support after delivery?',
                answer: 'Yes. Every service includes post-launch support, and we offer ongoing Support & Scale packages for ongoing management and growth.',
                icon: Shield
              },
            ].map((faq, index) => (
              <FadeIn key={index} delay={index * 80} className="rounded-xl border border-border/30 bg-card/50 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/20">
                    <faq.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                    <p className="text-sm text-foreground/60">{faq.answer}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to transform your systems?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Schedule a free discovery call with our team to explore which services align with your goals.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/assessment"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
              >
                Get a Free Assessment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border/50 px-7 py-3.5 text-sm font-semibold text-foreground transition-all hover:bg-card/50"
              >
                Schedule a Call <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
