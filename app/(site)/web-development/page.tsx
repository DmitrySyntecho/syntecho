import type { Metadata } from 'next'
import { CheckCircle2, Code, Smartphone, Palette, Zap, BarChart3 } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  title: 'Web Development Company in USA | Syntecho',
  description: 'Elevate your online presence with our expert web development company in the USA, focused on creating scalable digital products that drive success.',
  keywords: 'web development, web development company, web design, web design and development, website development, web development services',
  alternates: {
    canonical: '/web-development',
  },
  openGraph: {
    images: ogImage('Web Development Company in USA | Syntecho', '/web-development'),
    title: 'Web Development Company in USA | Syntecho',
    description: 'Elevate your online presence with our expert web development company in the USA, focused on creating scalable digital products that drive success.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development',
  },
}

const servicesOffered = [
  {
    icon: Code,
    title: 'Custom Web Applications',
    description: 'Full-stack web apps built to your exact specifications — from internal tools and portals to customer-facing platforms that scale under real-world load.',
  },
  {
    icon: Palette,
    title: 'Responsive Web Design',
    description: 'Pixel-perfect interfaces designed mobile-first, ensuring a consistent and polished experience across every screen size and device.',
  },
  {
    icon: Zap,
    title: 'Progressive Web Apps',
    description: 'Web applications that install like native apps, work offline, and deliver fast, app-like experiences without requiring users to visit an app store.',
  },
  {
    icon: BarChart3,
    title: 'E-Commerce Platforms',
    description: 'Custom storefronts and shopping experiences built for conversion — product catalogues, checkout flows, payment integration, and order management.',
  },
  {
    icon: Smartphone,
    title: 'API Development',
    description: 'RESTful and GraphQL APIs designed for reliability and developer experience — connecting your web application to internal services, data sources, and third-party tools.',
  },
  {
    icon: CheckCircle2,
    title: 'Web Performance',
    description: 'Audits and targeted optimizations to improve Core Web Vitals, cut load times, and raise Lighthouse scores — directly impacting SEO and user retention.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Scalable enterprise software built around your exact business processes and workflows.',
    href: '/',
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile apps for iOS and Android, designed for performance and usability.',
    href: '/mobile-app-development/',
  },
  {
    title: 'API Integration Services',
    description: 'Connect your web platform with third-party services, data pipelines, and internal systems through robust API integrations.',
    href: '/it-services/',
  },
]

export default function WebDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Web Development Company in United States for Scalable Digital Products"
        description="Syntecho builds custom web applications that scale with your business. From responsive websites to complex web platforms, we deliver solutions that work."
        bullets={[
          'Custom web apps built with modern React and Next.js stacks',
          'Mobile-first, responsive design on every device',
          'Performance-optimized for speed and Core Web Vitals',
          'Seamless integration with your existing tools and APIs',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'View Portfolio', href: '/work' }}
        animationType="web"
      />

      <Section id="services" tone="white" kicker="Services" title="Web Development Expertise">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" kicker="Why Syntecho" title="Why Choose Our Web Development Services" scene="web">
        <CheckList
          cols={1}
          items={[
            'Modern technology stack and best practices',
            'Responsive design for all devices',
            'SEO-optimized for search visibility',
            'High performance and scalability',
            'Security and data protection',
            'Ongoing support and maintenance',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Build Your Web Application?"
        text="Let's discuss how our web development services can bring your digital vision to life."
        action={<CtaLink href="/contact">Get started</CtaLink>}
        secondary={{ label: 'View our work', href: '/work' }}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
