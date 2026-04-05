import type { Metadata } from 'next'
import { CheckCircle2, BookOpen, Users, BarChart3, Smartphone, Lock } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/education-software-development',
  },
  title: 'Education Software Development Company | Syntecho',
  description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
  keywords: 'education software development, EdTech, learning management system, LMS, student portal, online learning',
  openGraph: {
    title: 'Education Software Development Company | Syntecho',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: BookOpen,
    title: 'Learning Management Systems',
    description: 'We build feature-complete LMS platforms with course authoring, content delivery, progress tracking, and certification management. Designed to scale from small training programs to institutions with hundreds of thousands of learners.',
  },
  {
    icon: Users,
    title: 'Student Portals',
    description: 'Our student portals give learners a unified hub for schedules, grades, assignments, and communications. Role-based access ensures students, teachers, and administrators each see the relevant information they need.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'We develop learning analytics dashboards that track completion rates, assessment scores, and engagement metrics at both individual and cohort levels. Institutions use these insights to improve curriculum and identify at-risk learners early.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Learning Apps',
    description: 'We create native iOS and Android learning apps with offline content access, push notifications, and adaptive interfaces for on-the-go study. Synced with the core LMS, learners stay current across all devices.',
  },
  {
    icon: Lock,
    title: 'Secure Architecture',
    description: 'We architect education platforms with FERPA and COPPA compliance, encrypted data storage, and SSO integration from the ground up. Regular penetration testing and role-based access controls protect sensitive student data.',
  },
  {
    icon: CheckCircle2,
    title: 'Integration Services',
    description: 'We connect education platforms to SIS, payment gateways, video conferencing tools, and identity providers through standard APIs and LTI connectors. Seamless integrations eliminate manual data entry and keep all systems in sync.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile apps that bring learning experiences to iOS and Android with offline support and smooth performance.',
    href: '/mobile-app-development/',
  },
  {
    title: 'Web Development',
    description: 'Responsive, accessible web platforms built for education, from student-facing portals to administrative dashboards and content delivery systems.',
    href: '/web-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Transform learner activity and assessment data into actionable insights that help educators improve outcomes and retention.',
    href: '/data-analytics/',
  },
]

export default function EducationSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Education Software Development Company for Modern eLearning"
        description="Syntecho builds LMS platforms and EdTech solutions that transform education. From student portals to learning analytics, we deliver scalable education software."
        bullets={['Learning management systems (LMS) with course and content tools', 'Student portals, grading, and progress tracking dashboards', 'Video streaming, quizzes, and interactive learning modules', 'Integration with SIS, payment gateways, and SSO providers']}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="web"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Education Software Expertise
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service, idx) => {
              const Icon = service.icon
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance">
              Why Choose Our Education Software Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Engaging and interactive learning platforms',
              'Student progress tracking and analytics',
              'Mobile-first design for accessibility',
              'Scalable infrastructure',
              'Data privacy and security',
              'Integration with existing systems',
            ].map((benefit, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-lg text-foreground">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Ready to Transform Your Education Platform?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's build an EdTech solution that empowers learning and engages students.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Platform <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
