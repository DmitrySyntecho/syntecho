import type { Metadata } from 'next'
import { Ticket, Calendar, Users, Zap, TrendingUp, AlertCircle, BarChart3, Workflow, MapPin } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/industries/events-operations-software',
  },
  title: 'Software Development for Events and Operations Businesses | Syntecho',
  description: 'Custom software for event companies — ticketing systems, attendee management, venue operations, registration and check-in tools, and real-time event analytics.',
  keywords: 'software development for events, event management software, ticketing platform development, attendee management software, venue operations software, event registration software, event operations platform, event tech development',
  openGraph: {
    images: ogImage('Software Development for Events and Operations Businesses | Syntecho', '/industries/events-operations-software'),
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

      <PageHero
        title="Software Development for Events and Operations Businesses"
        description="Ticketing platforms, attendee management systems, venue operations dashboards, and real-time analytics built specifically for event companies. Stop adapting to generic platforms — use software designed exactly for how your events run."
        cta={{ label: 'Start Qualification', href: '/qualify?type=professional-services' }}
        secondary={{ label: 'Learn more', href: '#problems' }}
      />

      <Section
        id="problems"
        tone="white"
        kicker="The challenge"
        title="Real Problems Event Companies Face"
        lead="Standard event platforms handle average use cases. Your events are unique — custom software solves the problems that generic platforms leave unresolved."
      >
        <FeatureGrid items={problems.map((p) => ({ title: p.title, description: p.description }))} />
      </Section>

      <Section
        tone="paper"
        kicker="What we build"
        title="What We Build for Event Companies"
        lead="From custom ticketing platforms to real-time venue dashboards — we build software that fits exactly how your events operate, with the features you actually need."
      >
        <FeatureGrid cols={2} items={solutions.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Section tone="dark" kicker="Why Syntecho" title="Why Event Companies Choose Syntecho">
        <FeatureGrid
          dark
          items={[
            {
              title: 'Purpose-Built for Your Industry',
              description:
                'We understand ticketing complexity, attendee workflows, multi-day scheduling, sponsor ROI tracking, and real-time venue operations. We have built event platforms before — we know what matters.',
            },
            {
              title: 'Integrates with Your Entire Stack',
              description:
                'We connect your event system with CRM platforms, email marketing tools, accounting software, payment processors, and analytics — so data flows between systems without manual entry.',
            },
            {
              title: 'You Control the Experience',
              description:
                'Your attendees see exactly what you want them to see. Sponsorships are displayed where you decide. Upsell opportunities are built into the workflow. You own the attendee experience.',
            },
            {
              title: 'Real-Time Visibility',
              description:
                'Live dashboards show attendance, capacity, revenue, sponsor engagement, and session popularity as events happen. You see problems in real time when you can still fix them.',
            },
            {
              title: 'Scales from Single Events to Series',
              description:
                'Whether you run one large annual conference or dozens of smaller events per year, your system manages them all with consistent branding, data collection, and reporting.',
            },
          ]}
        />
      </Section>

      <Section tone="paper" kicker="Related" title="Related Services">
        <FeatureGrid items={relatedServices.map((service) => ({ title: service.title, href: service.href }))} />
      </Section>

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      <CtaBand
        title="Ready to Build Event Software That Fits Your Business?"
        text="Let us understand how your events work. We will design a system that matches your operations exactly."
        action={<CtaLink href="/qualify?type=professional-services">Start Your Strategy Session</CtaLink>}
      />
    </>
  )
}
