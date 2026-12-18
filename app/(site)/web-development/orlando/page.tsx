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
    canonical: '/web-development/orlando',
  },
  title: 'Web Development Company in Orlando | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Orlando, focused on creating scalable digital products that drive success',
  keywords: 'web development Orlando, web development FL, software development Orlando',
  openGraph: {
    images: ogImage('Web Development Company in Orlando | Syntecho', '/web-development/orlando'),
    title: 'Web Development Company in Orlando | Syntecho',
    description:
      'Syntecho is a trusted web development company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/orlando',
  },
};

export default function WebDevelopmentOrlandoPage() {
  return (
    <main>
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        h1="Web Development Company in Orlando, FL for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom web apps with React, Next.js, and modern stacks',
          'Mobile-first responsive design on every device',
          'Performance-optimized for speed and Core Web Vitals',
          'API integrations with your existing tools and platforms',
        ]}
      />

      <Split tone="white" kicker="Web development" title="Web Development Services for Orlando Businesses" scene="product-development">
        <p>
          Orlando is home to growing companies across tourism, hospitality, and simulation technology. Syntecho specializes in building custom websites and web applications tailored to the unique demands of these industries — from guest-facing booking portals and ticketing platforms to immersive simulation interfaces and enterprise hospitality management systems.
        </p>
        <p>
          We use modern technology stacks including React, Next.js, and Node.js to deliver fast, secure, and conversion-focused web experiences that meet the high standards of Orlando's competitive market.
        </p>
      </Split>

      <Section tone="paper" kicker="Why Syntecho" title="Why Orlando Businesses Choose Syntecho">
        <CheckList
          items={[
            <>
              <strong>Industry Expertise:</strong> Deep experience serving tourism, hospitality, and simulation technology businesses in Orlando and the surrounding area.
            </>,
            <>
              <strong>Custom Solutions:</strong> We build web development solutions engineered specifically for your business needs.
            </>,
            <>
              <strong>Proven Track Record:</strong> Trusted by businesses across Central Florida to deliver scalable technology.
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

      <Section tone="white" kicker="Industries" title="Industries We Serve in Orlando">
        <FeatureGrid
          items={[
            {
              title: "Tourism",
              description: "Attractions, tour operators, and destination management companies leveraging web development to drive bookings, showcase experiences, and engage global visitors with fast, multilingual web platforms.",
            },
            {
              title: "Hospitality",
              description: "Hotels, resorts, and event venues using web development to streamline reservations, enable direct booking, and deliver seamless guest experiences online.",
            },
            {
              title: "Simulation Technology",
              description: "Defense contractors, training firms, and immersive experience companies applying web development to build interactive front-ends, real-time dashboards, and data visualization tools for complex simulation systems.",
            },
          ]}
        />
      </Section>

      <Section tone="paper" kicker="Other services" title="Other Services in Orlando">
        <FeatureGrid
          items={[
            { title: "Custom Software Development", description: "Custom software for Orlando businesses", href: "/orlando" },
            { title: "Mobile App Development", description: "iOS & Android apps for Central Florida", href: "/mobile-app-development/orlando/" },
            { title: "AI Software Development", description: "AI-powered solutions for Orlando businesses", href: "/ai-software-development/orlando/" },
            { title: "IT Consulting", description: "Strategic IT guidance for growing businesses", href: "/it-consulting/orlando/" },
            { title: "Cloud Migration", description: "Secure cloud adoption for Central Florida", href: "/cloud-migration/orlando/" },
            { title: "Data Analytics", description: "Business intelligence and reporting", href: "/data-analytics/orlando/" },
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
                  q: "Do you serve businesses in Orlando?",
                  a: "Yes. Syntecho provides web development services to businesses throughout Orlando and the surrounding area. We offer flexible remote and on-site engagement models.",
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
