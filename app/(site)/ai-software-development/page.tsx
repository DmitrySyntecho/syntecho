import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  title: 'AI Software Development Company in USA | Syntecho',
  description: 'Syntecho specializes in AI software development in USA, offering innovative solutions tailored to your needs. Transform your business with our expertise!',
  keywords: 'AI software development, AI/ML development, machine learning development, AI development company, artificial intelligence solutions, custom AI services',
  alternates: {
    canonical: '/ai-software-development',
  },
  openGraph: {
    images: ogImage('AI Software Development Company in USA | Syntecho', '/ai-software-development'),
    title: 'AI Software Development Company in USA | Syntecho',
    description: 'Syntecho specializes in AI software development in USA, offering innovative solutions tailored to your needs. Transform your business with our expertise!',
    type: 'website',
    url: 'https://www.syntecho.com/ai-software-development',
  },
}

const servicesOffered = [
  {
    title: 'AI/ML Model Development',
    description: 'Design and train custom machine learning models on your proprietary data — classification, regression, NLP, and recommendation engines built for production.',
  },
  {
    title: 'Intelligent Workflow Automation',
    description: 'Replace manual, rule-based processes with AI-driven workflows that adapt to context, handle exceptions, and improve over time.',
  },
  {
    title: 'Predictive Analytics',
    description: 'Build forecasting models that turn historical data into actionable predictions — demand planning, churn prediction, risk scoring, and more.',
  },
  {
    title: 'AI Chatbots & Assistants',
    description: 'Deploy conversational AI agents for customer support, internal knowledge retrieval, and guided workflows — integrated with your existing tools.',
  },
  {
    title: 'Computer Vision Solutions',
    description: 'Implement image recognition, object detection, and document analysis pipelines for quality control, inspection, and automated data extraction.',
  },
  {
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

      <Section id="services" tone="white" kicker="Services" title="AI & Machine Learning Expertise">
        <FeatureGrid items={servicesOffered} />
      </Section>

      <Split tone="paper" kicker="Why Syntecho" title="Why Choose Our AI Development" scene="ai">
        <CheckList
          cols={1}
          items={[
            'Expertise in production AI systems',
            'Custom models for your specific challenges',
            'Integration with existing systems',
            'Scalable infrastructure and deployment',
            'Ethical AI and responsible development',
            'Ongoing optimization and improvement',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Leverage AI for Your Business?"
        text="Let's discuss how AI and machine learning can automate processes and drive growth."
        action={<CtaLink href="/contact">Schedule Consultation</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our AI software development coverage across major U.S. markets"
      />
    </main>
  )
}
