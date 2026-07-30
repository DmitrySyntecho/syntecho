import type { Metadata } from 'next'
import { CheckCircle2, Brain, Zap, Workflow, BarChart3, Lightbulb, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'AI Software Development Company in USA | Syntecho',
  description: 'Syntecho specializes in AI software development in USA, offering innovative solutions tailored to your needs. Transform your business with our expertise!',
  keywords: 'AI software development, AI/ML development, machine learning development, AI development company, artificial intelligence solutions, custom AI services',
  alternates: {
    canonical: '/ai-software-development',
  },
  openGraph: {
    title: 'AI Software Development Company in USA | Syntecho',
    description: 'Syntecho specializes in AI software development in USA, offering innovative solutions tailored to your needs. Transform your business with our expertise!',
    type: 'website',
    url: 'https://www.syntecho.com/ai-software-development',
  },
}

const servicesOffered = [
  {
    icon: Brain,
    title: 'AI/ML Model Development',
    description: 'Design and train custom machine learning models on your proprietary data — classification, regression, NLP, and recommendation engines built for production.',
  },
  {
    icon: Workflow,
    title: 'Intelligent Workflow Automation',
    description: 'Replace manual, rule-based processes with AI-driven workflows that adapt to context, handle exceptions, and improve over time.',
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    description: 'Build forecasting models that turn historical data into actionable predictions — demand planning, churn prediction, risk scoring, and more.',
  },
  {
    icon: Zap,
    title: 'AI Chatbots & Assistants',
    description: 'Deploy conversational AI agents for customer support, internal knowledge retrieval, and guided workflows — integrated with your existing tools.',
  },
  {
    icon: Lightbulb,
    title: 'Computer Vision Solutions',
    description: 'Implement image recognition, object detection, and document analysis pipelines for quality control, inspection, and automated data extraction.',
  },
  {
    icon: TrendingUp,
    title: 'AI Strategy & Consulting',
    description: 'Map your AI opportunities, prioritize use cases by ROI, and build a roadmap from proof-of-concept through production deployment.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Scalable enterprise software built around your exact business processes and workflows.',
    href: '/',
  },
  {
    title: 'Data Analytics',
    description: 'Turn raw business data into dashboards, reports, and insights that drive decisions.',
    href: '/data-analytics/',
  },
  {
    title: 'IT Consulting',
    description: 'Strategic technology guidance for selecting, implementing, and optimizing your systems.',
    href: '/it-consulting/',
  },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/ai-software-development/chicago' },
  { name: 'Cleveland', href: '/ai-software-development/cleveland' },
  { name: 'Dallas', href: '/ai-software-development/dallas' },
  { name: 'Houston', href: '/ai-software-development/houston' },
  { name: 'New York', href: '/ai-software-development/new-york' },
  { name: 'Nashville', href: '/ai-software-development/nashville' },
  { name: 'Orlando', href: '/ai-software-development/orlando' },
  { name: 'Tampa', href: '/ai-software-development/tampa' },
  { name: 'Raleigh', href: '/ai-software-development/raleigh' },
  { name: 'West Palm Beach', href: '/ai-software-development/west-palm-beach' },
]

export default function AISoftwareDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="AI Software Development Company in United States"
        description="Syntecho builds custom AI and machine learning solutions that automate workflows, improve decisions, and create competitive advantages. From strategy to deployment, we deliver AI that works."
        bullets={[
          'Custom AI models trained on your specific business data',
          'Intelligent process automation to eliminate manual work',
          'Natural language processing and document extraction',
          'Seamless integration with your existing software stack',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Explore AI Strategy', href: '/it-consulting/' }}
        animationType="ai"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              AI & Machine Learning Expertise
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service, idx) => {
              const Icon = service.icon
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance">
              Why Choose Our AI Development
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Expertise in production AI systems',
              'Custom models for your specific challenges',
              'Integration with existing systems',
              'Scalable infrastructure and deployment',
              'Ethical AI and responsible development',
              'Ongoing optimization and improvement',
            ].map((benefit, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-lg text-foreground">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Ready to Leverage AI for Your Business?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how AI and machine learning can automate processes and drive growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Schedule Consultation <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our AI software development coverage across major U.S. markets"
      />
    </main>
  )
}
