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
    canonical: '/web-development/nashville',
  },
  title: 'Web Development Company in Nashville | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Nashville, focused on creating scalable digital products that drive success',
  keywords:
    'web development Nashville, web development Tennessee, web development Music City, software development Nashville',
  openGraph: {
    images: ogImage('Web Development Company in Nashville | Syntecho', '/web-development/nashville'),
    title: 'Web Development Company in Nashville | Syntecho',
    description:
      'Syntecho is a trusted web development company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/nashville',
  },
};

export default function WebDevelopmentNashvillePage() {
  return (
    <main>
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="Web Development Company in Nashville, TN for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom web apps with React, Next.js, and modern stacks',
          'Mobile-first responsive design on every device',
          'Performance-optimized for speed and Core Web Vitals',
          'API integrations with your existing tools and platforms',
        ]}
      />

      <Split tone="white" kicker="Web development" title="Web Development Services for Nashville Businesses" scene="product-development">
        <p>
          Nashville has evolved far beyond Music City — it's now one of the fastest-growing technology hubs in the Southeast, home to major healthcare IT companies, innovative music tech startups, and a booming logistics sector. Syntecho builds custom websites, web applications, and patient-facing portals that meet the specific demands of Nashville's most dynamic industries. Whether you're a healthcare company needing a HIPAA-compliant provider portal, a music tech platform building a royalty management system, or a logistics firm modernizing its operations dashboard, we deliver web solutions built to perform.
        </p>
        <p>
          We use modern frameworks including React, Next.js, and Node.js to build fast, secure, and scalable web experiences tailored to Nashville's high-growth business environment. No templates, no off-the-shelf products — every project is engineered from scratch.
        </p>
      </Split>

      <Section tone="paper" kicker="Why Syntecho" title="Why Nashville Businesses Choose Syntecho">
        <CheckList
          items={[
            <>
              <strong>Industry Expertise:</strong> Deep experience serving healthcare IT, music tech, and logistics companies in Nashville's rapidly expanding technology sector.
            </>,
            <>
              <strong>Custom Solutions:</strong> Every project is tailored to your workflows, compliance requirements, and business goals — never a generic template.
            </>,
            <>
              <strong>Proven Track Record:</strong> A consistent record of delivering high-quality web development projects on time and on budget for Nashville businesses.
            </>,
            <>
              <strong>Full Ownership:</strong> You retain all code and intellectual property. No recurring licensing fees or vendor dependencies.
            </>,
            <>
              <strong>Dedicated Support:</strong> Direct access to your engineering team throughout development and after launch.
            </>,
          ]}
        />
      </Section>

      <Section tone="white" kicker="Industries" title="Industries We Serve in Nashville">
        <FeatureGrid
          items={[
            {
              title: "Healthcare IT",
              description: "Healthcare technology companies, hospital systems, and health services organizations using web development to build patient portals, provider dashboards, care coordination tools, and HIPAA-compliant digital health platforms across Nashville's healthcare corridor.",
            },
            {
              title: "Music Tech",
              description: "Music technology companies, streaming platforms, and artist management firms building web applications for royalty tracking, rights management, fan engagement, and digital distribution that serve Nashville's global music industry.",
            },
            {
              title: "Logistics",
              description: "Transportation, supply chain, and logistics companies implementing web-based operations platforms, shipment tracking systems, and carrier management portals that keep Nashville's busy freight and distribution networks running smoothly.",
            },
          ]}
        />
      </Section>

      <Section tone="paper" kicker="Other services" title="Other Services in Nashville">
        <FeatureGrid
          items={[
            { title: "Mobile App Development", description: "iOS & Android apps for Nashville businesses", href: "/mobile-app-development/nashville/" },
            { title: "AI Software Development", description: "AI-powered solutions for Music City companies", href: "/ai-software-development/nashville/" },
            { title: "Enterprise Software Development", description: "Scalable enterprise platforms for Nashville organizations", href: "/enterprise-software-development/nashville/" },
            { title: "IT Consulting", description: "Strategic technology guidance for growing businesses", href: "/it-consulting/nashville/" },
            { title: "Cloud Migration", description: "Secure cloud adoption for Nashville enterprises", href: "/cloud-migration/nashville/" },
            { title: "Data Analytics", description: "Business intelligence and reporting solutions", href: "/data-analytics/nashville/" },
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
                  q: "Do you serve businesses in Nashville?",
                  a: "Yes. Syntecho provides web development services to businesses throughout Nashville, Brentwood, Franklin, and the broader Middle Tennessee area. We offer both remote and on-site engagement models to suit your team's preferences.",
                },
                {
                  q: "How do I get started?",
                  a: "Schedule a free consultation using the button below. We'll discuss your project requirements, timeline, and goals, then provide a detailed proposal tailored to your Nashville business.",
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
