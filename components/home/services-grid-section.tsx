'use client'

import Link from 'next/link'
import { Code2, Globe, Smartphone, Brain, Cloud, Zap, Shield, Database } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Scalable web applications built with modern technology',
    href: '/web-development',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Native iOS and Android apps that users love',
    href: '/mobile-app-development',
  },
  {
    icon: Brain,
    title: 'AI Software Development',
    description: 'Machine learning and AI-powered solutions',
    href: '/ai-software-development',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'AWS, Azure, and Google Cloud expertise',
    href: '/cloud-migration',
  },
  {
    icon: Code2,
    title: 'Custom Software',
    description: 'Enterprise-grade custom software systems',
    href: '/custom-software-development',
  },
  {
    icon: Database,
    title: 'Data & Analytics',
    description: 'Turn data into actionable business intelligence',
    href: '/data-analytics',
  },
  {
    icon: Zap,
    title: 'SaaS Development',
    description: 'Build and scale multi-tenant platforms',
    href: '/saas-development',
  },
  {
    icon: Shield,
    title: 'IT Consulting',
    description: 'Strategic technology guidance and support',
    href: '/it-consulting',
  },
]

export function ServicesGridSection() {
  return (
    <section className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <FadeIn>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-balance">
            Core Services We Offer
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive software development services tailored to your business needs
          </p>
        </div>
      </FadeIn>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <FadeIn key={service.href} delay={index * 80}>
              <Link
                href={service.href}
                className="group card-standard flex flex-col h-full hover:border-violet-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100 text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-colors mb-4">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-slate-900 group-hover:text-violet-600 transition-colors mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 flex-1">
                  {service.description}
                </p>
                <div className="mt-4 text-sm font-semibold text-violet-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more →
                </div>
              </Link>
            </FadeIn>
          )
        })}
      </div>
    </section>
  )
}
