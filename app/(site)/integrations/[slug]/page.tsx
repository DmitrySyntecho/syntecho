import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowRight, Check, ChevronRight, Database, CreditCard, Users, BarChart3, Calculator, Plug } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { ServiceFAQ } from '@/components/service-faq'

// Breadcrumb component for SEO
function Breadcrumb({ platform }: { platform: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-2 text-sm text-muted-foreground" itemScope itemType="https://schema.org/BreadcrumbList">
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link href="/" itemProp="item" className="hover:text-primary transition-colors">
            <span itemProp="name">Home</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>
        <ChevronRight className="h-3.5 w-3.5" />
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link href="/integrations" itemProp="item" className="hover:text-primary transition-colors">
            <span itemProp="name">Integrations</span>
          </Link>
          <meta itemProp="position" content="2" />
        </li>
        <ChevronRight className="h-3.5 w-3.5" />
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <span itemProp="name" className="text-foreground/80">{platform}</span>
          <meta itemProp="position" content="3" />
        </li>
      </ol>
    </nav>
  )
}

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
      { title: 'Business Systems Engineering', href: '/services/business-systems-engineering' },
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
    },
    twitter: {
      card: 'summary_large_image',
      title: integration.metaTitle,
      description: integration.metaDescription,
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

  const Icon = integration.icon

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.35_0.15_260/0.25),transparent_70%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            <Breadcrumb platform={integration.title} />
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">{integration.platformName} Platform</span>
                <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                  {integration.title}
                </h1>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {integration.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Discuss Your {integration.platformName} Project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/tools/ai-readiness-assessment"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Free Assessment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Why Choose Us</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              {integration.platformName} Integration Benefits
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {integration.benefits.map((benefit, index) => (
              <FadeIn key={benefit} delay={index * 60}>
                <div className="flex items-start gap-3 rounded-xl border border-border/50 bg-card p-5">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground">{benefit}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Services</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              {integration.platformName} Services We Provide
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {integration.services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 80}>
                <div className="card-glow h-full rounded-2xl border border-border/50 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Use Cases</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Common {integration.platformName} Integration Scenarios
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {integration.useCases.map((useCase, index) => (
              <FadeIn key={useCase.title} delay={index * 80}>
                <div className="h-full rounded-2xl border border-border/50 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{useCase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{useCase.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Technology</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              {integration.platformName} Technology Stack
            </h2>
          </FadeIn>
          <div className="mt-8 flex flex-wrap gap-3">
            {integration.techStack.map((tech, index) => (
              <FadeIn key={tech} delay={index * 40}>
                <span className="rounded-lg border border-border/50 bg-card px-4 py-2 text-sm font-medium text-foreground">
                  {tech}
                </span>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Process</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              {integration.platformName} Implementation Process
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {integration.process.map((step, index) => (
              <FadeIn key={step.step} delay={index * 80}>
                <div className="h-full rounded-2xl border border-border/50 bg-card p-6">
                  <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{step.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              {integration.platformName} Integration Questions
            </h2>
          </FadeIn>
          <div className="mt-10">
            <ServiceFAQ faqs={integration.faqs} />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Related Services</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Explore More Services</h2>
          </FadeIn>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {integration.relatedServices.map((service, index) => (
              <FadeIn key={service.title} delay={index * 80}>
                {service.href ? (
                  <Link
                    href={service.href}
                    className="group card-glow flex items-center gap-4 rounded-2xl border border-border/50 bg-card p-5 transition-all hover:border-primary/30"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                      <Plug className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                    </div>
                  </Link>
                ) : (
                  <div className="card-glow flex items-center gap-4 rounded-2xl border border-border/50 bg-card p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                      <Plug className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{service.title}</h3>
                    </div>
                  </div>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to get started with {integration.platformName}?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Let us discuss your {integration.platformName} requirements. We will provide a clear plan, timeline, and budget.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
              >
                Book a Call <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/tools/ai-readiness-assessment"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                Get a Free Assessment
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
