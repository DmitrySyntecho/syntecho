import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';
import { Section, Split, CheckList, FeatureGrid } from '@/components/redesign/kit/blocks';
import { FaqList } from '@/components/redesign/kit/faq';
import { Reveal } from '@/components/redesign/motion';

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/tampa',
  },
  title: 'Web Development Company in Tampa | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Tampa, focused on creating scalable digital products that drive success',
  keywords: 'web development Tampa, web development FL, software development Tampa',
  openGraph: {
    images: ogImage('Web Development Company in Tampa | Syntecho', '/web-development/tampa'),
    title: 'Web Development Company in Tampa | Syntecho',
    description:
      'Syntecho is a trusted web development company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/tampa',
  },
};

export default function WebDevelopmentTampaPage() {
  return (
    <main>
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Tampa"
        citySlug="tampa"
        state="Florida"
        region="the Tampa Bay Area"
        h1="Web Development Company in Tampa, FL for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom web apps with React, Next.js, and modern stacks',
          'Mobile-first responsive design on every device',
          'Performance-optimized for speed and Core Web Vitals',
          'API integrations with your existing tools and platforms',
        ]}
      />

      <Split tone="white" kicker="Web development" title="Web Development Services for Tampa Businesses" scene="product-development">
        <p>
          Tampa is home to growing companies across finance, cybersecurity, and logistics. Syntecho specializes in building custom websites and web applications tailored to these industries' demanding requirements — from secure client portals for financial services firms and compliance-ready dashboards for cybersecurity companies to real-time freight tracking platforms and logistics management interfaces.
        </p>
        <p>
          We build with modern stacks including React, Next.js, and Node.js, delivering performant and secure web experiences that meet the high expectations of Tampa Bay's growing professional services market.
        </p>
      </Split>

      <Section tone="paper" kicker="Why Syntecho" title="Why Tampa Businesses Choose Syntecho">
        <CheckList
          items={[
            <>
              <strong>Industry Expertise:</strong> Deep experience serving finance, cybersecurity, and logistics businesses in Tampa and the surrounding area.
            </>,
            <>
              <strong>Custom Solutions:</strong> We build web development solutions engineered specifically for your business needs.
            </>,
            <>
              <strong>Proven Track Record:</strong> Trusted by businesses across the Tampa Bay area to deliver scalable technology.
            </>,
            <>
              <strong>Full Ownership:</strong> You own all code and intellectual property. No vendor lock-in.
            </>,
            <>
              <strong>Dedicated Support:</strong> Ongoing support and partnership throughout your project and beyond.
            </>,
          ]}
        />
      </Section>

      <Section tone="white" kicker="Industries" title="Industries We Serve in Tampa">
        <FeatureGrid
          items={[
            {
              title: "Finance",
              description: "Banks, wealth management firms, and fintech companies leveraging web development to build secure client-facing portals, regulatory-compliant reporting tools, and modern interfaces that replace outdated legacy systems.",
            },
            {
              title: "Cybersecurity",
              description: "Security firms and managed service providers using web development to build threat intelligence dashboards, customer-facing security portals, and marketing platforms that demonstrate their expertise to enterprise clients.",
            },
            {
              title: "Logistics",
              description: "Freight brokers, third-party logistics providers, and supply chain companies applying web development to create shipment tracking portals, carrier management tools, and customer-facing order visibility platforms.",
            },
          ]}
        />
      </Section>

      <Section tone="paper" kicker="Other services" title="Other Services in Tampa">
        <FeatureGrid
          items={[
            { title: "Custom Software Development", description: "Custom software for Tampa businesses", href: "/tampa" },
            { title: "Mobile App Development", description: "iOS & Android apps for the Tampa Bay area", href: "/mobile-app-development/tampa/" },
            { title: "AI Software Development", description: "AI-powered solutions for Tampa businesses", href: "/ai-software-development/tampa/" },
            { title: "IT Consulting", description: "Strategic IT guidance for growing businesses", href: "/it-consulting/tampa/" },
            { title: "Cloud Migration", description: "Secure cloud adoption for Tampa Bay", href: "/cloud-migration/tampa/" },
            { title: "Data Analytics", description: "Business intelligence and reporting", href: "/data-analytics/tampa/" },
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
                  q: "Do you serve businesses in Tampa?",
                  a: "Yes. Syntecho provides web development services to businesses throughout Tampa and the surrounding area. We offer flexible remote and on-site engagement models.",
                },
                {
                  q: "How do I get started?",
                  a: "Schedule a free consultation using the button below. We'll discuss your project requirements and provide a detailed proposal.",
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
  );
}
