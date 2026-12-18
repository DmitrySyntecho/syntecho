import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'
import { Section, Split, CheckList, FeatureGrid } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/raleigh/',
  },
  title: 'Web Development Company in Raleigh | Syntecho',
  description: 'Elevate your online presence with our expert web development company in Raleigh, focused on creating scalable digital products that drive success',
  keywords: 'web development Raleigh, web development North Carolina, web development Research Triangle, software development Raleigh',
  openGraph: {
    images: ogImage('Web Development Company in Raleigh | Syntecho', '/web-development/raleigh'),
    title: 'Web Development Company in Raleigh | Syntecho',
    description: 'Syntecho is a trusted web development company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/raleigh',
  },
}

export default function WebDevelopmentRaleighPage() {
  return (
    <main>
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="Web Development Company in Raleigh, NC for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom web apps with React, Next.js, and modern stacks',
          'Mobile-first responsive design on every device',
          'Performance-optimized for speed and Core Web Vitals',
          'API integrations with your existing tools and platforms',
        ]}
      />

      <Split tone="white" kicker="Web development" title="Web Development Services for Raleigh Businesses" scene="product-development">
        <p>
          Raleigh's booming tech ecosystem demands web solutions that can keep pace with rapid growth and complex technical requirements. Syntecho designs and develops custom websites, web applications, and data-driven portals for biotech companies, university-affiliated research organizations, and enterprise technology firms throughout the Research Triangle. Whether you need a secure research collaboration portal, a product-facing application for your SaaS platform, or a high-performance marketing site, our engineers build solutions that are fast, scalable, and built for growth.
        </p>
        <p>
          We use modern stacks including React, Next.js, and Node.js to deliver web experiences that meet the technical expectations of Raleigh's sophisticated business community. Every project is custom-built to your specifications — no templates, no shortcuts, no vendor lock-in.
        </p>
      </Split>

      <Section tone="paper" kicker="Why Syntecho" title="Why Raleigh Businesses Choose Syntecho">
        <CheckList
          items={[
            <>
              <strong>Industry Expertise:</strong> Deep experience serving biotech, research, and enterprise technology companies in the Research Triangle and beyond.
            </>,
            <>
              <strong>Custom Solutions:</strong> Every engagement is tailored to your specific workflows, compliance needs, and business goals — never off-the-shelf.
            </>,
            <>
              <strong>Proven Track Record:</strong> A consistent record of delivering complex web projects on time and on budget for high-growth organizations.
            </>,
            <>
              <strong>Full Ownership:</strong> You retain all code and intellectual property. No recurring license fees or platform dependencies.
            </>,
            <>
              <strong>Dedicated Support:</strong> Direct access to your engineering team throughout development and after launch.
            </>,
          ]}
        />
      </Section>

      <Section tone="white" kicker="Industries" title="Industries We Serve in Raleigh">
        <FeatureGrid
          items={[
            {
              title: "Biotech",
              description: "Biotechnology and life sciences companies using web development to power research portals, data visualization tools, and regulatory-compliant patient-facing applications across the Research Triangle.",
            },
            {
              title: "Research Institutions",
              description: "Universities, think tanks, and research organizations building web platforms that support collaboration, grant management, and academic publishing workflows.",
            },
            {
              title: "Enterprise Technology",
              description: "Software companies, SaaS providers, and large technology organizations in Raleigh building high-performance web applications that serve thousands of users with reliability and speed.",
            },
          ]}
        />
      </Section>

      <Section tone="paper" kicker="Other services" title="Other Services in Raleigh">
        <FeatureGrid
          items={[
            { title: "Mobile App Development", description: "iOS & Android apps for Raleigh businesses", href: "/mobile-app-development/raleigh/" },
            { title: "AI Software Development", description: "AI-powered solutions for Research Triangle companies", href: "/ai-software-development/raleigh/" },
            { title: "Enterprise Software Development", description: "Scalable enterprise platforms for Raleigh organizations", href: "/enterprise-software-development/raleigh/" },
            { title: "IT Consulting", description: "Strategic technology guidance for growing businesses", href: "/it-consulting/raleigh/" },
            { title: "Cloud Migration", description: "Secure cloud adoption for Raleigh enterprises", href: "/cloud-migration/raleigh/" },
            { title: "Data Analytics", description: "Business intelligence and reporting solutions", href: "/data-analytics/raleigh/" },
          ]}
        />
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
          <div className="flex flex-col gap-10">
            <FaqList
              schema={false}
              items={[
                {
                  q: "Do you serve businesses in Raleigh?",
                  a: "Yes. Syntecho provides web development services to businesses throughout Raleigh, Durham, Chapel Hill, and the broader Research Triangle area. We offer both remote and on-site engagement models to fit your team's needs.",
                },
                {
                  q: "How do I get started?",
                  a: "Schedule a free consultation using the button below. We'll discuss your project requirements, timeline, and goals, then provide a detailed proposal tailored to your business.",
                },
              ]}
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="rd-btn rd-btn-primary">
                Get a Free Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/web-development" className="rd-btn rd-btn-outline">
                View All Web Development Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
