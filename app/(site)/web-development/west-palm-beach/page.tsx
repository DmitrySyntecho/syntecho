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
    canonical: '/web-development/west-palm-beach',
  },
  title: 'Web Development Company in West Palm Beach | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in West Palm Beach, focused on creating scalable digital products that drive success',
  keywords:
    'web development West Palm Beach, web development South Florida, web development Boca Raton, web development Fort Lauderdale',
  openGraph: {
    images: ogImage('Web Development Company in West Palm Beach | Syntecho', '/web-development/west-palm-beach'),
    title: 'Web Development Company in West Palm Beach | Syntecho',
    description:
      'Syntecho is a trusted web development company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/west-palm-beach',
  },
};

export default function WebDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="West Palm Beach"
        citySlug="west-palm-beach"
        state="Florida"
        region="South Florida"
        h1="Web Development Company in West Palm Beach, FL for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom web apps with React, Next.js, and modern stacks',
          'Mobile-first responsive design on every device',
          'Performance-optimized for speed and Core Web Vitals',
          'API integrations with your existing tools and platforms',
        ]}
      />

      <Split tone="white" kicker="Web development" title="Web Development Services in South Florida" scene="product-development">
        <p>
          West Palm Beach businesses need more than a basic website — they need a performant, conversion-focused digital presence that reflects their brand and drives measurable results. Syntecho designs and develops custom websites, web applications, and e-commerce platforms for healthcare practices, financial services firms, and real estate companies throughout Palm Beach County. Whether you need a patient portal, a client-facing financial dashboard, or a property listing platform, our engineers build solutions that are fast, secure, and built to scale.
        </p>
        <p>
          We use modern technology stacks including React, Next.js, and Node.js to deliver web experiences that meet the high expectations of South Florida's competitive business environment. Every project is built from scratch to your specifications — no generic templates or cookie-cutter solutions.
        </p>
      </Split>

      <Section tone="paper" kicker="Why Syntecho" title="Why West Palm Beach Companies Choose Syntecho">
        <CheckList
          items={[
            <>
              <strong>Local Partnership:</strong> We understand the South Florida business landscape and build lasting relationships with our clients.
            </>,
            <>
              <strong>Industry Expertise:</strong> Deep experience serving healthcare, finance, and real estate businesses in the region.
            </>,
            <>
              <strong>Proven Results:</strong> Track record of delivering scalable web development solutions for growing businesses.
            </>,
            <>
              <strong>Full Ownership:</strong> You own all code and intellectual property. No vendor lock-in.
            </>,
            <>
              <strong>Scalable Solutions:</strong> Systems built to grow with your business without expensive replacements.
            </>,
          ]}
        />
      </Section>

      <Section tone="white" kicker="Industries" title="Industries We Serve in West Palm Beach">
        <FeatureGrid
          items={[
            {
              title: "Healthcare",
              description: "Medical practices, healthcare organizations, and wellness companies leveraging web development to improve operations and patient outcomes — from HIPAA-compliant patient portals to appointment booking systems.",
            },
            {
              title: "Financial Services",
              description: "Accounting firms, wealth management practices, and finance companies using web development for better performance and compliance — including secure client portals, calculators, and regulatory-ready interfaces.",
            },
            {
              title: "Real Estate",
              description: "Real estate teams, property management companies, and development firms applying web development to streamline operations — including MLS-integrated listing platforms, virtual tour integrations, and lead capture sites.",
            },
          ]}
        />
      </Section>

      <Section tone="paper" kicker="Other services" title="Other Services in West Palm Beach">
        <FeatureGrid
          items={[
            { title: "Custom Software Development", description: "Custom software for West Palm Beach businesses", href: "/west-palm-beach" },
            { title: "Mobile App Development", description: "iOS & Android apps for South Florida", href: "/mobile-app-development/west-palm-beach/" },
            { title: "AI Software Development", description: "AI-powered solutions for local businesses", href: "/ai-software-development/west-palm-beach/" },
            { title: "IT Consulting", description: "Strategic IT guidance for growing businesses", href: "/it-consulting/west-palm-beach/" },
            { title: "Cloud Migration", description: "Secure cloud adoption for South Florida", href: "/cloud-migration/west-palm-beach/" },
            { title: "Data Analytics", description: "Business intelligence and reporting", href: "/data-analytics/west-palm-beach/" },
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
                  q: "Do you serve businesses throughout South Florida?",
                  a: "Yes. We serve businesses across West Palm Beach, Boca Raton, Fort Lauderdale, and throughout South Florida. We offer both in-person and remote engagements.",
                },
                {
                  q: "How do I get started with Syntecho?",
                  a: "Schedule a free consultation using the button below. We'll discuss your project, goals, and provide a detailed proposal.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <Section tone="paper">
        <FeatureGrid
          items={[
            {
              title: "Office Location",
              description: (
                <>
                  700 S. Rosemary Ave, Suite 204
                  <br />
                  West Palm Beach, FL, US
                </>
              ),
            },
            {
              title: "Direct Support",
              description: "Dedicated project teams and local account managers",
            },
            {
              title: "Quick Response",
              description: "Fast communication and flexible local engagement",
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
      </Section>
    </main>
  );
}
