import Link from 'next/link'
import type { Metadata } from 'next'
import { Ticket, ArrowRight, CheckCircle2, Calendar, Users, Zap, TrendingUp, AlertCircle, BarChart3, Workflow, MapPin } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/events-operations-software',
  },
  title: 'Software Development for Events and Operations Businesses | Syntecho',
  description: 'Custom software for event companies — ticketing systems, attendee management, venue operations, registration and check-in tools, and real-time event analytics.',
  keywords: 'software development for events, event management software, ticketing platform development, attendee management software, venue operations software, event registration software, event operations platform, event tech development',
  openGraph: {
    title: 'Software Development for Events and Operations Businesses | Syntecho',
    description: 'Ticketing systems, attendee management, venue operations software, and real-time analytics for event companies and operations teams.',
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What software does Syntecho build for events and operations businesses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build custom ticketing platforms, attendee management systems, venue operations dashboards, registration and check-in tools, real-time analytics dashboards, sponsor and vendor portals, session scheduling systems, and post-event reporting platforms for event companies, production teams, venue operators, and event management organizations.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why do event companies need custom software instead of standard platforms?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard event platforms are designed for average conferences — they do not handle unique ticket types, complex VIP workflows, sponsor integrations, multi-day scheduling complexity, real-time capacity management, or post-event analytics specific to your business model. Custom software lets you control attendee flow, capture data your way, integrate with your systems, and build competitive advantages through unique attendee experiences.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a custom ticketing system?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build custom ticketing platforms with flexible pricing tiers, dynamic pricing, group discounts, early-bird pricing, membership integration, waitlist management, refund workflows, and integrations with payment processors and accounting systems. The system handles single events or recurring event series with full reporting and attendee data capture.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build registration and check-in tools?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build registration portals where attendees pre-register, create profiles, and answer pre-event surveys. On event day, we provide mobile check-in apps with barcode scanning, offline capability, real-time capacity tracking, and integration with your badge printing and signage systems — so staff can check in attendees in seconds.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can event software integrate with our accounting or CRM systems?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build integrations so attendee data, ticket sales, sponsor info, and revenue flow automatically to your CRM, accounting system, and analytics platforms. Integration reduces manual data entry, ensures your systems stay in sync, and keeps you from entering the same data multiple times.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the typical timeline for event software development?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Event software projects typically run 10–18 weeks. A focused check-in system or simple ticketing platform may take 8–12 weeks. A comprehensive platform with ticketing, attendee management, venue operations, and real-time analytics typically takes 14–18 weeks. We scope and discuss timeline before we start.',
      },
    },
  ],
}

const problems = [
  {
    icon: Ticket,
    title: 'Ticketing Is Rigid and Hard to Customize',
    description: 'Standard ticketing platforms do not handle your unique ticket types, pricing rules, group discounts, VIP workflows, or early-bird pricing without workarounds.',
  },
  {
    icon: Users,
    title: 'Attendee Data Is Scattered',
    description: 'Attendees are in the ticketing system, but registration answers, survey data, check-in status, and engagement all live in separate tools with no single source of truth.',
  },
  {
    icon: Calendar,
    title: 'Check-In and Registration Are Slow',
    description: 'Long lines at registration. Check-in staff juggle paper, call lists, and manual badge printing. Attendees get frustrated before the event even starts.',
  },
  {
    icon: AlertCircle,
    title: 'You Cannot See Real-Time Event Status',
    description: 'You do not know how many people are actually there, which sessions are full, or where bottlenecks are happening until afterward.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Are Delayed and Incomplete',
    description: 'Post-event reporting requires manual data assembly. Revenue, attendance, sponsor ROI, and session popularity data trickle in days or weeks after the event.',
  },
  {
    icon: Workflow,
    title: 'Sponsor Integration Is Manual and Error-Prone',
    description: 'Sponsor data, leads captured, and ROI tracking happen in spreadsheets and emails. Sponsor portals do not exist or are difficult to maintain.',
  },
]

const solutions = [
  {
    title: 'Custom Ticketing Platforms',
    description: 'Flexible ticketing with custom pricing tiers, dynamic pricing, group discounts, early-bird pricing, membership integration, and refund workflows.',
    icon: Ticket,
  },
  {
    title: 'Attendee Management Systems',
    description: 'Unified attendee profiles with registration data, survey responses, ticket info, check-in status, engagement tracking, and post-event follow-up.',
    icon: Users,
  },
  {
    title: 'Mobile Registration and Check-In Apps',
    description: 'On-device check-in with barcode scanning, offline capability, real-time capacity tracking, badge integration, and instant reporting.',
    icon: MapPin,
  },
  {
    title: 'Venue Operations Dashboards',
    description: 'Real-time dashboards showing attendance, capacity by area, line status, check-in speed, session popularity, and resource utilization.',
    icon: BarChart3,
  },
  {
    title: 'Sponsor and Vendor Portals',
    description: 'Portals where sponsors access leads, track booth traffic, download reports, and manage their involvement across event series.',
    icon: Workflow,
  },
  {
    title: 'Session Scheduling and Speaker Management',
    description: 'Custom systems for complex multi-day schedules, speaker bios, room assignments, conflict management, and attendee session preferences.',
    icon: Calendar,
  },
  {
    title: 'Real-Time Analytics and Reporting',
    description: 'Live dashboards during events and comprehensive post-event reports including attendance, revenue, sponsor ROI, session performance, and attendee engagement.',
    icon: TrendingUp,
  },
  {
    title: 'CRM and Accounting Integrations',
    description: 'Automated data flow between your event system and CRM, email marketing, accounting, and analytics platforms.',
    icon: Zap,
  },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Business Systems Engineering' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

const faqs = [
  {
    question: 'What software does Syntecho build for events and operations businesses?',
    answer: 'We build custom ticketing platforms, attendee management systems, venue operations dashboards, registration and check-in tools, real-time analytics dashboards, sponsor and vendor portals, session scheduling systems, and post-event reporting platforms for event companies, production teams, venue operators, and event management organizations.',
  },
  {
    question: 'Why do event companies need custom software instead of standard platforms?',
    answer: 'Standard event platforms are designed for average conferences — they do not handle unique ticket types, complex VIP workflows, sponsor integrations, multi-day scheduling complexity, real-time capacity management, or post-event analytics specific to your business model. Custom software lets you control attendee flow, capture data your way, integrate with your systems, and build competitive advantages through unique attendee experiences.',
  },
  {
    question: 'Can you build a custom ticketing system?',
    answer: 'Yes. We build custom ticketing platforms with flexible pricing tiers, dynamic pricing, group discounts, early-bird pricing, membership integration, waitlist management, refund workflows, and integrations with payment processors and accounting systems. The system handles single events or recurring event series with full reporting and attendee data capture.',
  },
  {
    question: 'Can you build registration and check-in tools?',
    answer: 'Yes. We build registration portals where attendees pre-register, create profiles, and answer pre-event surveys. On event day, we provide mobile check-in apps with barcode scanning, offline capability, real-time capacity tracking, and integration with your badge printing and signage systems — so staff can check in attendees in seconds.',
  },
  {
    question: 'Can event software integrate with our accounting or CRM systems?',
    answer: 'Yes. We build integrations so attendee data, ticket sales, sponsor info, and revenue flow automatically to your CRM, accounting system, and analytics platforms. Integration reduces manual data entry, ensures your systems stay in sync, and keeps you from entering the same data multiple times.',
  },
  {
    question: 'What is the typical timeline for event software development?',
    answer: 'Event software projects typically run 10–18 weeks. A focused check-in system or simple ticketing platform may take 8–12 weeks. A comprehensive platform with ticketing, attendee management, venue operations, and real-time analytics typically takes 14–18 weeks. We scope and discuss timeline before we start.',
  },
]

export default function EventsOperationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Software Development for Events and Operations Businesses
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-foreground/70 max-w-3xl mx-auto text-pretty">
              Ticketing platforms, attendee management systems, venue operations dashboards, and real-time analytics built specifically for event companies. Stop adapting to generic platforms — use software designed exactly for how your events run.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/qualify?type=professional-services"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Start Qualification <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="#problems" className="text-primary hover:underline font-medium">
                Learn more
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Problems Section */}
      <section id="problems" className="py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">
                Real Problems Event Companies Face
              </h2>
              <p className="text-lg text-foreground/70 max-w-3xl">
                Standard event platforms handle average use cases. Your events are unique — custom software solves the problems that generic platforms leave unresolved.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <FadeIn key={index} delay={index * 0.05}>
                <div className="rounded-lg border border-border p-6 bg-background/50 backdrop-blur hover:border-primary/50 transition-colors">
                  <problem.icon className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">{problem.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">{problem.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 lg:py-28 border-t border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">
                What We Build for Event Companies
              </h2>
              <p className="text-lg text-foreground/70 max-w-3xl">
                From custom ticketing platforms to real-time venue dashboards — we build software that fits exactly how your events operate, with the features you actually need.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <FadeIn key={index} delay={index * 0.05}>
                <div className="rounded-lg border border-border p-6 bg-background">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <solution.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{solution.title}</h3>
                      <p className="text-foreground/70 text-sm leading-relaxed">{solution.description}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Syntecho */}
      <section className="py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-balance">
                Why Event Companies Choose Syntecho
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Purpose-Built for Your Industry</h3>
                    <p className="text-foreground/70">
                      We understand ticketing complexity, attendee workflows, multi-day scheduling, sponsor ROI tracking, and real-time venue operations. We have built event platforms before — we know what matters.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Integrates with Your Entire Stack</h3>
                    <p className="text-foreground/70">
                      We connect your event system with CRM platforms, email marketing tools, accounting software, payment processors, and analytics — so data flows between systems without manual entry.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">You Control the Experience</h3>
                    <p className="text-foreground/70">
                      Your attendees see exactly what you want them to see. Sponsorships are displayed where you decide. Upsell opportunities are built into the workflow. You own the attendee experience.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Real-Time Visibility</h3>
                    <p className="text-foreground/70">
                      Live dashboards show attendance, capacity, revenue, sponsor engagement, and session popularity as events happen. You see problems in real time when you can still fix them.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Scales from Single Events to Series</h3>
                    <p className="text-foreground/70">
                      Whether you run one large annual conference or dozens of smaller events per year, your system manages them all with consistent branding, data collection, and reporting.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 lg:py-28 border-t border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-12">Related Services</h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedServices.map((service, index) => (
              <FadeIn key={index} delay={index * 0.05}>
                {service.href ? (
                  <Link
                    href={service.href}
                    className="group p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all"
                  >
                    <span className="text-foreground font-medium group-hover:text-primary transition-colors inline-flex items-center gap-2">
                      {service.title}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </Link>
                ) : (
                  <div className="p-4 rounded-lg border border-border">
                    <span className="text-foreground font-medium inline-flex items-center gap-2">
                      {service.title}
                    </span>
                  </div>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">
              Frequently Asked Questions
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <FadeIn key={index} delay={index * 0.05}>
                <details className="group rounded-lg border border-border p-6 hover:border-primary/50 transition-colors cursor-pointer">
                  <summary className="flex items-center justify-between font-semibold text-foreground">
                    {faq.question}
                    <span className="transition-transform group-open:rotate-180">▼</span>
                  </summary>
                  <p className="mt-4 text-foreground/70 leading-relaxed">{faq.answer}</p>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 border-t border-border bg-primary/5">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">
              Ready to Build Event Software That Fits Your Business?
            </h2>
            <p className="text-lg text-foreground/70 mb-8">
              Let us understand how your events work. We will design a system that matches your operations exactly.
            </p>
            <Link
              href="/qualify?type=professional-services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors text-lg"
            >
              Start Your Strategy Session <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
