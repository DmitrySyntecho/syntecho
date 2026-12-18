import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Database } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'
import { ogImage } from '@/lib/og'

type IntegrationData = {
  icon: typeof Database
  platformName: string
  title: string
  subtitle: string
  description: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  benefits: string[]
  services: { title: string; description: string }[]
  useCases: { title: string; description: string }[]
  techStack: string[]
  process: { step: string; description: string }[]
  faqs: { question: string; answer: string }[]
  relatedIntegrations: string[]
  relatedServices: { title: string; href?: string }[]
}

const integrationsData: Record<string, IntegrationData> = {
  'odoo-integration-services': {
    icon: Database,
    platformName: 'Odoo',
    title: 'Odoo Integration Services',
    subtitle: 'Expert Odoo ERP/CRM implementation, customization, and integration',
    description: 'We provide comprehensive Odoo integration services including implementation, custom module development, third-party integrations, data migration, and ongoing support. Our certified team helps businesses leverage Odoo to streamline operations and drive growth.',
    metaTitle: 'Odoo Integration Services | Odoo Implementation & Development | Syntecho',
    metaDescription: 'Professional Odoo integration and implementation services. Custom Odoo development, third-party integrations, migration, and support for businesses of all sizes.',
    keywords: ['odoo integration', 'odoo implementation', 'odoo customization', 'odoo development', 'odoo erp', 'odoo crm', 'odoo consulting'],
    benefits: [
      'Certified Odoo implementation expertise',
      'Custom module development for unique needs',
      'Seamless third-party system integrations',
      'Data migration from legacy systems',
      'Comprehensive user training and documentation',
      'Ongoing support and optimization',
    ],
    services: [
      { title: 'Odoo Implementation', description: 'Full deployment including needs analysis, configuration, customization, testing, and go-live support.' },
      { title: 'Custom Module Development', description: 'Build custom Odoo modules and workflows tailored to your specific business processes.' },
      { title: 'Third-Party Integration', description: 'Connect Odoo with your existing systems including e-commerce, payment gateways, shipping, and marketing tools.' },
      { title: 'Data Migration', description: 'Migrate data from legacy ERP systems, spreadsheets, or other platforms to Odoo with full data integrity.' },
      { title: 'Odoo Upgrade & Migration', description: 'Upgrade existing Odoo installations to newer versions or migrate between Odoo editions.' },
      { title: 'Support & Maintenance', description: 'Ongoing technical support, bug fixes, performance optimization, and feature enhancements.' },
    ],
    useCases: [
      { title: 'E-Commerce Integration', description: 'Connect Odoo with Shopify, WooCommerce, Magento, or your custom e-commerce platform for unified inventory and orders.' },
      { title: 'Payment Processing', description: 'Integrate Stripe, PayPal, Authorize.net, or regional payment gateways with Odoo for automated payment reconciliation.' },
      { title: 'Shipping & Logistics', description: 'Connect with FedEx, UPS, USPS, DHL, or custom logistics providers for automated shipping and tracking.' },
      { title: 'Marketing Automation', description: 'Sync Odoo with HubSpot, Mailchimp, or Klaviyo for unified customer data and marketing campaigns.' },
      { title: 'Accounting Integration', description: 'Connect Odoo with QuickBooks, Xero, or banking systems for automated financial workflows.' },
      { title: 'Manufacturing & Inventory', description: 'Implement Odoo MRP with barcode scanning, IoT sensors, and real-time inventory tracking.' },
    ],
    techStack: ['Odoo ERP', 'Odoo CRM', 'Python', 'PostgreSQL', 'XML/QWeb', 'JavaScript', 'REST APIs', 'XML-RPC'],
    process: [
      { step: 'Discovery & Analysis', description: 'Understand your business processes, current systems, and Odoo requirements through stakeholder interviews and process mapping.' },
      { step: 'Solution Design', description: 'Design the Odoo architecture including module selection, customizations, integrations, and data models.' },
      { step: 'Development & Configuration', description: 'Configure standard Odoo modules and develop custom functionality according to specifications.' },
      { step: 'Data Migration', description: 'Migrate and validate data from existing systems with thorough testing and cleanup.' },
      { step: 'Testing & Training', description: 'Conduct user acceptance testing and provide comprehensive training for all user roles.' },
      { step: 'Go-Live & Support', description: 'Deploy to production with monitoring, provide go-live support, and transition to ongoing maintenance.' },
    ],
    faqs: [
      { question: 'Which Odoo edition do you work with?', answer: 'We work with both Odoo Community and Enterprise editions. We help you choose the right edition based on your feature requirements and budget.' },
      { question: 'How long does an Odoo implementation take?', answer: 'Basic implementations take 4-8 weeks. Complex implementations with multiple modules, custom development, and extensive integrations typically take 3-6 months.' },
      { question: 'Can you integrate Odoo with our existing systems?', answer: 'Yes, we specialize in connecting Odoo to CRMs, e-commerce platforms, payment systems, shipping providers, accounting software, and custom applications via APIs.' },
      { question: 'Do you provide ongoing Odoo support?', answer: 'Yes, we offer support packages including bug fixes, minor enhancements, version upgrades, user support, and performance optimization.' },
      { question: 'Can you migrate us from another ERP to Odoo?', answer: 'Absolutely. We have migrated businesses from SAP, NetSuite, QuickBooks, spreadsheets, and various legacy systems to Odoo.' },
      { question: 'What industries do you serve with Odoo?', answer: 'We have implemented Odoo for manufacturing, retail, wholesale, professional services, construction, and logistics companies.' },
    ],
    relatedIntegrations: ['netsuite-integration-services', 'salesforce-integration-services', 'stripe-integration-services'],
    relatedServices: [
      { title: 'Business Systems Engineering' },
      { title: 'Automation Integrations' },
      { title: 'Custom Software Development' },
    ],
  },
}

// Generate static params for all integration pages
export async function generateStaticParams() {
  return Object.keys(integrationsData).map((slug) => ({ slug }))
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const integration = integrationsData[slug]
  if (!integration) return {}
  
  return {
    title: integration.metaTitle,
    description: integration.metaDescription,
    keywords: integration.keywords.join(', '),
    openGraph: {
      title: integration.metaTitle,
      description: integration.metaDescription,
      type: 'website',
      siteName: 'Syntecho',
      url: `https://www.syntecho.com/integrations/${slug}`,
      images: ogImage(integration.metaTitle, `/integrations/${slug}`),
    },
    twitter: {
      card: 'summary_large_image',
      title: integration.metaTitle,
      description: integration.metaDescription,
      images: ogImage(integration.metaTitle, `/integrations/${slug}`),
    },
    alternates: {
      canonical: `https://www.syntecho.com/integrations/${slug}`,
    },
  }
}

export default async function IntegrationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const integration = integrationsData[slug]

  if (!integration) {
    notFound()
  }

  return (
    <>
      {/* Hero */}
      <PageHero
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Integrations', href: '/integrations' },
          { label: integration.title },
        ]}
        kicker={<>{integration.platformName} Platform</>}
        title={integration.title}
        description={integration.description}
        cta={{ label: `Discuss Your ${integration.platformName} Project`, href: '/contact' }}
        secondary={{ label: 'Free Assessment', href: '/tools/ai-readiness-assessment' }}
      />

      {/* Benefits */}
      <Section tone="white" kicker="Why Choose Us" title={<>{integration.platformName} Integration Benefits</>}>
        <CheckList items={integration.benefits} />
      </Section>

      {/* Services */}
      <Section tone="paper" kicker="Our Services" title={<>{integration.platformName} Services We Provide</>}>
        <FeatureGrid items={integration.services} />
      </Section>

      {/* Use Cases */}
      <Section tone="white" kicker="Use Cases" title={<>Common {integration.platformName} Integration Scenarios</>}>
        <FeatureGrid items={integration.useCases} />
      </Section>

      {/* Tech Stack */}
      <Section tone="paper" kicker="Technology" title={<>{integration.platformName} Technology Stack</>}>
        <Reveal from="up" className="flex flex-wrap gap-2.5">
          {integration.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-[10px] bg-white px-4 py-2.5 text-[14px] font-medium"
              style={{ boxShadow: '0 0 0 1px var(--rd-line) inset', color: 'var(--rd-text)' }}
            >
              {tech}
            </span>
          ))}
        </Reveal>
      </Section>

      {/* Process */}
      <Section tone="dark" kicker="Our Process" title={<>{integration.platformName} Implementation Process</>}>
        <Reveal from="up" stagger={0.1} as="ol" className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {integration.process.map((step, index) => (
            <li key={step.step} data-reveal-item className="flex flex-col gap-4 border-t pt-6" style={{ borderColor: 'var(--rd-line-dark)' }}>
              <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent-soft)' }}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="rd-h3 text-white">{step.step}</h3>
              <p className="rd-body" style={{ color: 'var(--rd-on-dark-2)' }}>
                {step.description}
              </p>
            </li>
          ))}
        </Reveal>
      </Section>

      {/* FAQs */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">{integration.platformName} Integration Questions</h2>
          </Reveal>
          <FaqList items={integration.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      {/* Related Services */}
      <Section tone="paper" kicker="Related Services" title="Explore More Services">
        <FeatureGrid items={integration.relatedServices.map((service) => ({ title: service.title, href: service.href }))} />
      </Section>

      {/* CTA */}
      <CtaBand
        title={<>Ready to get started with {integration.platformName}?</>}
        text={<>Let us discuss your {integration.platformName} requirements. We will provide a clear plan, timeline, and budget.</>}
        action={<CtaLink href="/contact">Book a Call</CtaLink>}
        secondary={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
        scene="integrations"
      />
    </>
  )
}
