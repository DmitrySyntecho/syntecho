'use client'

import Link from 'next/link'
import { ArrowRight, BookOpen, BarChart3, Zap, HelpCircle } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const resources = [
  {
    title: 'What Is Custom Software Development?',
    description: 'Understand when and why businesses invest in custom software versus platforms.',
    icon: BookOpen,
    href: '/resources/what-is-custom-software',
    featured: true,
  },
  {
    title: 'Custom Software Development Cost',
    description: 'Breakdown of factors that influence cost and how to budget for custom projects.',
    icon: BarChart3,
    href: '/resources/custom-software-development-costs',
  },
  {
    title: 'Choosing Your Software Development Partner',
    description: 'Key criteria for evaluating and selecting the right development partner.',
    icon: HelpCircle,
    href: '/resources/choosing-software-partner',
  },
  {
    title: 'Custom vs Off-the-Shelf Software',
    description: 'Comparison framework to determine what approach fits your business needs.',
    icon: Zap,
    href: '/resources/custom-vs-saas',
  },
  {
    title: 'API Integration Best Practices',
    description: 'Learn how to build robust API integrations across your tech stack.',
    icon: Zap,
    href: '/resources/api-integration-guide',
  },
  {
    title: 'Odoo Integration Guide',
    description: 'Deep dive into Odoo implementation and integration strategies.',
    icon: BookOpen,
    href: '/resources/odoo-integration-guide',
  },
]

export function ResourcesSection() {
  const featuredResource = resources.find((r) => r.featured)
  const otherResources = resources.filter((r) => !r.featured)

  return (
    <section className="relative py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Insights and Resources
          </h2>
          <p className="mt-4 text-base text-foreground/60">
            Learn about custom software, integrations, and digital transformation
          </p>
        </FadeIn>

        {featuredResource && (
          <FadeIn delay={100} className="mb-12">
            <Link
              href={featuredResource.href}
              className="group block overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/5 to-transparent p-8 transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <featuredResource.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {featuredResource.title}
                  </h3>
                  <p className="mt-2 text-foreground/60">{featuredResource.description}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                    Read Now
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          </FadeIn>
        )}

        <FadeIn delay={200}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherResources.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                className="group block rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
              >
                <div className="mb-4 rounded-lg bg-foreground/5 p-3 w-fit">
                  <resource.icon className="h-5 w-5 text-foreground/70 group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {resource.title}
                </h3>
                <p className="mt-2 text-sm text-foreground/60">{resource.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More
                  <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
