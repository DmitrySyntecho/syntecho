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
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
  },
  {
    icon: Users,
    title: 'Student Portals',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Learning Apps',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
  },
  {
    icon: Lock,
    title: 'Secure Architecture',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
  },
  {
    icon: CheckCircle2,
    title: 'Integration Services',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Mobile App Development',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
    href: '/mobile-app-development/',
  },
  {
    title: 'Web Development',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
    href: '/web-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Syntecho builds custom eLearning platforms, LMS solutions, and digital education tools for schools and enterprises.',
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
