import Link from 'next/link'
import type { Metadata } from 'next'
import { HeartPulse, ArrowRight, CheckCircle2, Clock, Users, FileText, TrendingUp, AlertCircle, BarChart3, Zap, Shield } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Healthcare Software Development Services | Syntecho',
  description: 'Custom healthcare software development — patient portals, scheduling systems, EHR integrations, and HIPAA-compliant operational tools for clinics, healthcare groups, labs, and telehealth platforms.',
  keywords: 'healthcare software development, custom healthcare software, patient portal development, EHR integration services, HIPAA compliant software development, healthcare operations software, telehealth software development, medical software development',
  openGraph: {
    title: 'Healthcare Software Development Services | Syntecho',
    description: 'Secure, HIPAA-compliant software for healthcare organizations — patient portals, scheduling, EHR integrations, and operations tools.',
    type: 'website',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What healthcare software does Syntecho build?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build patient portals, appointment scheduling and management systems, EHR and EMR integrations, telehealth platforms, clinical operations dashboards, lab and diagnostic portals, revenue cycle tools, and custom healthcare workflow automation. We focus on non-clinical operational software — tools that support how healthcare organizations manage patients, staff, and operations rather than point-of-care clinical systems.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is the software you build HIPAA compliant?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'HIPAA compliance is built into the architecture of any software we develop that handles protected health information (PHI). This includes encrypted data storage and transmission, role-based access control, audit logging, BAA agreements, and access monitoring. We work with healthcare organizations to understand the specific compliance requirements for their use case and build accordingly.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you integrate with our existing EHR or EMR system?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build integrations with EHR and EMR platforms using HL7 FHIR and other supported APIs where available. Common integrations include Epic, Athenahealth, Modernizing Medicine, eClinicalWorks, and custom legacy systems. Integration allows patient data, scheduling information, and clinical notes to flow between systems without manual re-entry.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between clinical software and operational software in healthcare?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Clinical software (EHR systems, point-of-care tools, diagnostic software) is used directly in patient care and faces strict FDA and regulatory requirements. Operational software supports the business and administrative side of healthcare — patient intake and scheduling, portal access, billing workflows, staff management, referral tracking, and reporting. We build operational software, not clinical decision support or diagnostic tools.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a patient portal for our healthcare organization?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build custom patient portals that give patients secure access to their records, appointment scheduling and management, care instructions, billing and payment, and secure messaging with care teams. Portals are built to be HIPAA-compliant, accessible on mobile and desktop, and integrated with your EHR or scheduling system so data stays in sync.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does healthcare software development take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Healthcare software projects typically run 10–24 weeks depending on complexity, integration requirements, and compliance needs. A focused patient portal with scheduling and messaging may take 10–14 weeks. A comprehensive operations platform with EHR integration, reporting, and billing workflows typically takes 16–24 weeks. We scope every project carefully before committing to a timeline.',
      },
    },
  ],
}

const problems = [
  {
    icon: Clock,
    title: 'Scheduling and Intake Are Manual and Fragmented',
    description: 'Phone-based scheduling, paper intake forms, and disconnected pre-visit workflows create delays and inconsistency across locations.',
  },
  {
    icon: Users,
    title: 'Patients Lack Self-Service Access',
    description: 'No portal for appointment management, records access, care instructions, or secure messaging forces staff to field routine patient requests.',
  },
  {
    icon: AlertCircle,
    title: 'Systems Don\'t Talk to Each Other',
    description: 'EHR, billing, scheduling, and operations tools operate independently. Data is re-entered manually, creating errors and slowing every workflow.',
  },
  {
    icon: Shield,
    title: 'Compliance and Security Are Hard to Maintain',
    description: 'Tracking HIPAA-required access logs, managing PHI permissions, and maintaining audit trails across multiple systems is operationally difficult.',
  },
  {
    icon: BarChart3,
    title: 'Operational Visibility Is Limited',
    description: 'Leadership doesn\'t have clear, real-time visibility into patient volume, staff utilization, revenue cycle status, or operational KPIs.',
  },
  {
    icon: TrendingUp,
    title: 'Growth Creates Coordination Complexity',
    description: 'Expanding to new locations, adding providers, or launching new service lines is slowed by operational systems that don\'t scale cleanly.',
  },
]

const solutions = [
  {
    title: 'Patient Portals',
    description: 'Secure, mobile-friendly portals giving patients access to scheduling, records, care instructions, billing, and secure messaging — HIPAA-compliant by design.',
    icon: Users,
  },
  {
    title: 'Appointment Scheduling and Management Systems',
    description: 'Online scheduling with provider availability, location selection, appointment type routing, automated reminders, and waitlist management.',
    icon: Clock,
  },
  {
    title: 'EHR and EMR Integrations',
    description: 'HL7 FHIR-based integrations with Epic, Athenahealth, eClinicalWorks, and other platforms so patient and appointment data flows between systems.',
    icon: Zap,
  },
  {
    title: 'Clinical Operations Dashboards',
    description: 'Real-time operational dashboards for practice managers and administrators — patient volume, provider utilization, revenue cycle, and care gap tracking.',
    icon: BarChart3,
  },
  {
    title: 'Telehealth Platforms',
    description: 'Custom telehealth and virtual care tools with secure video, intake workflows, prescription requests, and follow-up management.',
    icon: HeartPulse,
  },
  {
    title: 'Referral Management Systems',
    description: 'Structured referral workflows connecting referring providers, specialists, and patients — with status tracking, fax automation, and follow-up.',
    icon: FileText,
  },
  {
    title: 'Revenue Cycle and Billing Tools',
    description: 'Custom billing workflow tools, insurance verification automation, claims tracking dashboards, and payment portal integration.',
    icon: TrendingUp,
  },
  {
    title: 'Compliance and Access Control Systems',
    description: 'Role-based PHI access, audit logging, consent management, and HIPAA-aligned security architecture across all systems we build.',
    icon: Shield,
  },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

const faqs = [
  {
    question: 'What healthcare software does Syntecho build?',
    answer: 'We build patient portals, appointment scheduling and management systems, EHR and EMR integrations, telehealth platforms, clinical operations dashboards, lab and diagnostic portals, revenue cycle tools, and custom healthcare workflow automation. We focus on non-clinical operational software — tools that support how healthcare organizations manage patients, staff, and operations rather than point-of-care clinical systems.',
  },
  {
    question: 'Is the software you build HIPAA compliant?',
    answer: 'HIPAA compliance is built into the architecture of any software we develop that handles protected health information (PHI). This includes encrypted data storage and transmission, role-based access control, audit logging, BAA agreements, and access monitoring. We work with healthcare organizations to understand the specific compliance requirements for their use case and build accordingly.',
  },
  {
    question: 'Can you integrate with our existing EHR or EMR system?',
    answer: 'Yes. We build integrations with EHR and EMR platforms using HL7 FHIR and other supported APIs where available. Common integrations include Epic, Athenahealth, Modernizing Medicine, eClinicalWorks, and custom legacy systems. Integration allows patient data, scheduling information, and clinical notes to flow between systems without manual re-entry.',
  },
  {
    question: 'What is the difference between clinical software and operational software in healthcare?',
    answer: 'Clinical software (EHR systems, point-of-care tools, diagnostic software) is used directly in patient care and faces strict FDA and regulatory requirements. Operational software supports the business and administrative side of healthcare — patient intake and scheduling, portal access, billing workflows, staff management, referral tracking, and reporting. We build operational software, not clinical decision support or diagnostic tools.',
  },
  {
    question: 'Can you build a patient portal for our healthcare organization?',
    answer: 'Yes. We build custom patient portals that give patients secure access to their records, appointment scheduling and management, care instructions, billing and payment, and secure messaging with care teams. Portals are built to be HIPAA-compliant, accessible on mobile and desktop, and integrated with your EHR or scheduling system so data stays in sync.',
  },
  {
    question: 'How long does healthcare software development take?',
    answer: 'Healthcare software projects typically run 10–24 weeks depending on complexity, integration requirements, and compliance needs. A focused patient portal with scheduling and messaging may take 10–14 weeks. A comprehensive operations platform with EHR integration, reporting, and billing workflows typically takes 16–24 weeks. We scope every project carefully before committing to a timeline.',
  },
]

export default function HealthcarePage() {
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Healthcare</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Healthcare Software Development Services
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60">
              We build secure, HIPAA-compliant healthcare software for clinics, healthcare groups, telehealth platforms, labs, and health-adjacent businesses — patient portals, scheduling systems, EHR integrations, and operational tools.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/qualify?type=home-qualification"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Strategy Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Explore Our Services
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5 text-sm">
              {[
                'HIPAA-compliant by design',
                'Patient portals and scheduling',
                'EHR and EMR integrations',
                'Telehealth platforms',
                'Revenue cycle and billing tools',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-left text-xs md:text-sm">
                  <CheckCircle2 size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">{point}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Problems */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">The Challenge</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Operational Challenges Healthcare Organizations Face
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Healthcare organizations operate under regulatory requirements, patient experience expectations, and operational pressures that generic software doesn't address well. Software development for healthcare requires understanding both the compliance landscape and the practical workflows of clinical and administrative teams.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {problems.map((problem, index) => (
                <FadeIn key={problem.title} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-colors">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <problem.icon size={24} className="text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{problem.title}</h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">{problem.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-16 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">What We Build</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Healthcare Software Solutions We Develop
              </h2>
              <p className="text-lg text-foreground/60">
                We focus on operational and administrative healthcare software — the systems that support patient access, scheduling, billing, and operational management. We do not build clinical decision support or diagnostic tools.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {solutions.map((solution, index) => (
                <FadeIn key={solution.title} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-background/50">
                    <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <solution.icon size={18} className="text-primary flex-shrink-0" />
                      {solution.title}
                    </h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">{solution.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Compliance */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-12">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Security and Compliance</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                How We Approach HIPAA Compliance in Healthcare Software
              </h2>
              <p className="text-lg text-foreground/60 max-w-3xl">
                Healthcare software that handles PHI must be built with compliance as a foundational concern, not an afterthought. Our approach to HIPAA-compliant software development includes:
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'PHI Encryption', description: 'All protected health information is encrypted at rest and in transit using industry-standard encryption protocols.' },
                { title: 'Role-Based Access Control', description: 'Granular permissions ensure users only access the PHI their role requires — nothing more.' },
                { title: 'Audit Logging', description: 'Complete audit trails for every access, modification, and export of PHI, supporting HIPAA access log requirements.' },
                { title: 'Business Associate Agreements', description: 'We sign BAAs with healthcare clients as required under HIPAA for business associates handling PHI.' },
                { title: 'Secure Infrastructure', description: 'Applications are deployed on HIPAA-eligible infrastructure with appropriate security controls.' },
                { title: 'Minimum Necessary Standard', description: 'Systems are designed to collect and display only the PHI necessary for each function and user role.' },
              ].map((item, index) => (
                <FadeIn key={item.title} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                    <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Shield size={16} className="text-primary flex-shrink-0" />
                      {item.title}
                    </h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">{item.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-12">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Who We Work With</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Healthcare Organizations We Support
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Medical Practices and Clinics', detail: 'Patient portals, online scheduling, intake workflows, EHR integrations, and practice management tools' },
                { name: 'Telehealth Platforms', detail: 'Virtual care infrastructure, secure video integration, asynchronous messaging, and digital intake flows' },
                { name: 'Healthcare Groups and MSOs', detail: 'Multi-location operations platforms, provider dashboards, credentialing tools, and group reporting' },
                { name: 'Labs and Diagnostic Centers', detail: 'Patient-facing result portals, referring provider portals, order management, and result delivery workflows' },
                { name: 'Home Health and Care Coordination', detail: 'Care coordination platforms, visit scheduling, caregiver management, and patient communication tools' },
                { name: 'Health-Adjacent Businesses', detail: 'Wellness platforms, health insurance tech, pharmacy tools, and digital health products that require HIPAA compliance' },
              ].map((item, index) => (
                <FadeIn key={item.name} delay={index * 50}>
                  <div className="p-6 rounded-xl border border-border/50 bg-background/50">
                    <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                    <p className="text-sm text-foreground/60 leading-relaxed">{item.detail}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mid CTA */}
      <section className="relative py-20">
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-4">
              Ready to Discuss Your Healthcare Software Project?
            </h2>
            <p className="text-foreground/60 mb-6 leading-relaxed">
              We'll help you scope the right solution — patient portal, scheduling system, EHR integration, or operational platform.
            </p>
            <Link
              href="/qualify?type=home-qualification"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
            >
              Book a Strategy Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <div className="mb-16 text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Questions?</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <FadeIn key={faq.question} delay={index * 50}>
                  <details className="group rounded-xl border border-border/50 bg-card/30 p-6 hover:border-primary/30 transition-colors cursor-pointer">
                    <summary className="flex items-center justify-between font-semibold text-foreground list-none">
                      {faq.question}
                      <span className="ml-4 flex-shrink-0 transition-transform group-open:rotate-180">
                        <svg className="w-5 h-5 text-foreground/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-4 text-foreground/70 leading-relaxed">{faq.answer}</p>
                  </details>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Services */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-12 text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary mb-2 block">Related Services</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Services We Use to Build Healthcare Software
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service, index) => (
                <FadeIn key={service.title} delay={index * 50}>
                  <Link
                    href={service.href}
                    className="group p-6 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 hover:bg-card/50 transition-all"
                  >
                    <h3 className="font-semibold text-foreground flex items-center justify-between mb-2">
                      {service.title}
                      <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                    </h3>
                    <p className="text-sm text-foreground/60">Learn more about this service</p>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 bg-card/30">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-6">
              Let's Build Secure, Compliant Healthcare Software Together
            </h2>
            <p className="text-lg text-foreground/60 mb-8 leading-relaxed">
              From patient portals to EHR integrations, we help healthcare organizations build the software they need to operate efficiently and serve patients well.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/qualify?type=home-qualification"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Strategy Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                View All Industries
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
