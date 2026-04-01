import Link from 'next/link'
import type { Metadata } from 'next'
import { Cog, ArrowRight, Layers, Zap, TrendingUp, Shield, CheckCircle2, AlertCircle, BarChart3, Clock, Users, Workflow, Database, Code } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services/odoo-consulting/',
  },
  title: 'Odoo Consulting Services | ERP Implementation & Optimization | Syntecho',
  description: 'Syntecho provides Odoo consulting services including ERP implementation, system optimization, module configuration, and strategy for businesses using or planning to implement Odoo.',
  keywords: 'odoo consulting, odoo consultant, odoo implementation, odoo erp implementation, odoo erp consulting, odoo services, odoo configuration, odoo optimization',
  openGraph: {
    title: 'Odoo Consulting Services for ERP Implementation | Syntecho',
    description: 'Strategic Odoo consulting for implementation, optimization, and business system configuration.',
    type: 'website',
  },
}

const problemsSolved = [
  {
    icon: AlertCircle,
    title: 'Odoo Implementation Complexity',
    description: 'Odoo has hundreds of modules and configuration options. Without a clear strategy, implementation becomes bloated, slow, and expensive.',
  },
  {
    icon: Users,
    title: 'Poor Module and Workflow Fit',
    description: 'Default Odoo modules don\'t always match your operations. Poor configuration creates friction and low adoption.',
  },
  {
    icon: Database,
    title: 'Incomplete System Design',
    description: 'Odoo is powerful but needs thoughtful architecture. Data models, workflows, and integrations require strategic planning.',
  },
  {
    icon: Clock,
    title: 'Integration Challenges',
    description: 'Your existing systems (CRM, eCommerce, portals) aren\'t connected to Odoo. Data silos and manual workarounds continue.',
  },
  {
    icon: TrendingUp,
    title: 'Limited Adoption and ROI',
    description: 'Teams resist change or work around Odoo. The system doesn\'t deliver expected efficiency gains.',
  },
  {
    icon: BarChart3,
    title: 'Optimization Missed',
    description: 'Odoo isn\'t being used to its full potential. You\'re missing visibility, automation, and operational efficiency opportunities.',
  },
]

const consultingServices = [
  {
    icon: Workflow,
    title: 'Odoo Implementation Strategy',
    description: 'Strategic planning for Odoo deployments. Phasing, module selection, data migration, and integration roadmap.',
  },
  {
    icon: CheckCircle2,
    title: 'Odoo Module Configuration',
    description: 'Proper setup and configuration of Odoo modules to match your business processes. CRM, sales, inventory, accounting, and operations.',
  },
  {
    icon: Users,
    title: 'Business Process Optimization',
    description: 'Streamline your workflows to align with Odoo. Reduce manual steps, improve efficiency, and increase adoption.',
  },
  {
    icon: Database,
    title: 'Odoo Data Migration',
    description: 'Strategic planning and execution of data migration from legacy systems. Data cleaning, validation, and verification.',
  },
  {
    icon: BarChart3,
    title: 'Odoo Reporting and Analytics',
    description: 'Configure Odoo reports, dashboards, and analytics. Real-time visibility into operations, sales, inventory, and finance.',
  },
  {
    icon: Code,
    title: 'Odoo Customization and Modules',
    description: 'Custom Odoo modules and configurations for unique business requirements. Building on Odoo\'s framework without excessive custom code.',
  },
  {
    icon: Zap,
    title: 'Workflow Automation in Odoo',
    description: 'Configure automated workflows, approvals, and notifications. Reduce manual work and enforce business processes.',
  },
  {
    icon: TrendingUp,
    title: 'System Performance Optimization',
    description: 'Optimize Odoo performance, database design, and infrastructure. Ensure fast response times and scalability.',
  },
]

const benefits = [
  'Strategic Odoo implementation aligned with your business goals',
  'Reduced implementation time and cost through focused planning',
  'Higher user adoption through better fit with workflows',
  'Clean data migration and system transition',
  'Odoo as operational hub connected to your entire tech stack',
  'Better visibility, control, and efficiency across operations',
]

const faqs = [
  {
    question: 'What is Odoo consulting?',
    answer: 'Odoo consulting involves strategic planning and implementation of Odoo ERP systems. This includes assessing your business needs, designing system architecture, configuring modules, planning data migration, integration with other systems, workflow optimization, and training. Good Odoo consulting ensures successful implementation, adoption, and ROI.',
  },
  {
    question: 'When should we hire an Odoo consultant?',
    answer: 'Hire an Odoo consultant when: (1) planning an Odoo implementation, (2) your current Odoo setup isn\'t working well, (3) you need guidance on module selection, (4) you\'re planning to integrate Odoo with other systems, (5) you want to optimize existing Odoo workflows, (6) you need custom modules or specialized configuration.',
  },
  {
    question: 'What\'s the difference between Odoo consulting and Odoo integration?',
    answer: 'Odoo consulting focuses on configuring and optimizing Odoo itself—modules, workflows, data, dashboards, and operations. Odoo integration focuses on connecting Odoo with external systems like CRM, eCommerce, accounting, or portals. These often go together—you optimize Odoo first, then integrate it with other systems.',
  },
  {
    question: 'How long does an Odoo implementation typically take?',
    answer: 'Timeline depends on scope and complexity. Small implementations (single department) might take 2-4 months. Mid-market implementations (multiple modules, integrations) typically take 4-8 months. Large enterprise implementations might take 8-12+ months. We typically phase implementations to deliver value early.',
  },
  {
    question: 'Can we integrate Odoo with systems we already use?',
    answer: 'Absolutely. Odoo integrations are often a key part of consulting engagements. We connect Odoo with CRM, eCommerce platforms, accounting systems, custom applications, and specialized business tools. Odoo becomes your operational hub with everything else feeding clean data into it.',
  },
  {
    question: 'What about training and change management?',
    answer: 'Strong Odoo implementations include training and change management. We help your team understand new processes, provide hands-on training, and support adoption. User adoption is critical to implementation success and ROI realization.',
  },
]

const relatedServices = [
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
  { title: 'Custom Software Development', href: '/services/custom-software-development-services' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'Business Systems Engineering', href: '/services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
]

export default function OdooConsulting() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Odoo Consulting Services',
          description: 'Strategic Odoo ERP implementation and consulting services',
          provider: {
            '@type': 'Organization',
            name: 'Syntecho',
          },
        })}
      </script>
      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
                Odoo Consulting Services for Successful ERP Implementation
              </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-xl text-foreground/70 max-w-3xl mb-8 text-balance leading-relaxed">
                Strategic Odoo consulting that helps you implement, optimize, and integrate Odoo as your operational hub. From module configuration to system integration, we help you get the ROI you expect from Odoo.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/qualify?type=software-consulting" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="#form" className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all duration-200">
                Discuss Your Odoo Needs
              </Link>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  'Strategic Odoo implementation planning',
                  'Module configuration aligned with operations',
                  'Data migration and system transition',
                  'Integration with CRM, eCommerce, accounting',
                  'Performance optimization and adoption support',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{point}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Problems Solved Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Problems Odoo Consulting Solves</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {problemsSolved.map((problem, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/30 transition-colors">
                    <problem.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-3">{problem.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{problem.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Consulting Services Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Our Odoo Consulting Services</h2>
              <p className="text-lg text-foreground/60 mb-12 max-w-3xl">Comprehensive Odoo consulting to implement, optimize, and integrate your ERP system.</p>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {consultingServices.map((service, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/30 transition-colors h-full">
                    <service.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-3">{service.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Benefits of Strategic Odoo Consulting</h2>
            </FadeIn>

            <div className="space-y-4">
              {benefits.map((benefit, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="flex gap-4 p-4 rounded-lg border border-primary/20 bg-primary/5">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80 text-lg">{benefit}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Our Approach Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Our Odoo Consulting Approach</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { step: 'Business Discovery', desc: 'Deep dive into your operations, current systems, goals, and pain points.' },
                { step: 'Odoo Strategy & Planning', desc: 'Design Odoo implementation roadmap, module selection, and phasing.' },
                { step: 'System Configuration', desc: 'Configure Odoo modules, workflows, and data models to match your business.' },
                { step: 'Data Migration', desc: 'Plan and execute data migration from legacy systems with validation.' },
                { step: 'Integration Design', desc: 'Connect Odoo with CRM, eCommerce, accounting, and custom systems.' },
                { step: 'Training & Support', desc: 'Train teams, manage change, and support adoption and optimization.' },
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 border border-primary/30 mb-4">
                      <span className="text-primary font-bold">{i + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{item.step}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Odoo Consulting FAQs</h2>
            </FadeIn>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{faq.question}</h3>
                    <p className="text-foreground/70 leading-relaxed">{faq.answer}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Related Services</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedServices.map((service, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <Link href={service.href} className="p-4 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/50 hover:bg-primary/5 transition-all group">
                    <span className="text-foreground/80 group-hover:text-primary transition-colors">{service.title}</span>
                    <ArrowRight className="h-4 w-4 inline ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready for Strategic Odoo Consulting?</h2>
              <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
                Let's discuss your Odoo implementation, optimization, or integration strategy.
              </p>
              <Link href="/qualify?type=software-consulting" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
                Book Your Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  )
}
