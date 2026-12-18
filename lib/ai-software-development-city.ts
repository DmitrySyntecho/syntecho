import type { Metadata } from 'next'
import type { AIDocumentContent } from '@/lib/ai-software-development-document-content'
import { aiSoftwareDocumentContentBySlug } from '@/lib/ai-software-development-document-content'
import { ogImage } from '@/lib/og'

export interface AICityIndustry {
  title: string
  description: string
}

export interface AICityPageConfig {
  slug: string
  city: string
  state: string
  region: string
  heroTitle: string
  heroDescription: string
  metadataDescription: string
  keywords: string
  introTitle: string
  introParagraphs: [string, string]
  industries: AICityIndustry[]
  benefits: string[]
  documentContent?: AIDocumentContent
  noIndex?: boolean
}

export const aiSoftwareCityPages: Record<string, AICityPageConfig> = {
  chicago: {
    slug: 'chicago',
    city: 'Chicago',
    state: 'Illinois',
    region: 'Chicago and the broader Midwest',
    heroTitle: 'AI Software Development Company in Chicago',
    heroDescription:
      'Syntecho provides AI software development services for businesses in Chicago and across the Midwest. We build applied AI systems that improve product workflows, reduce manual operations, and support real business use cases beyond demos.',
    metadataDescription:
      'Syntecho provides AI software development services for Chicago businesses building automation, data workflows, and AI-powered product features.',
    keywords: 'ai software development Chicago, AI automation Chicago, generative AI development Chicago',
    documentContent: aiSoftwareDocumentContentBySlug.chicago,
    introTitle: 'AI Software Development for Chicago Businesses',
    introParagraphs: [
      'Many Chicago teams are looking for practical AI applications that improve operations, customer workflows, and decision-making without becoming isolated experiments. Syntecho builds AI software that connects to your operational systems, data sources, and product surfaces so the result is useful in production rather than limited to a demo.',
      'We support generative AI features, document processing, workflow automation, decision support, and data-assisted product experiences where reliability, security, and maintainability are part of the build from day one.',
    ],
    industries: [
      {
        title: 'Manufacturing and Industrial Operations',
        description:
          'Document extraction, workflow support, anomaly review tooling, and decision-assist systems connected to operational data.',
      },
      {
        title: 'Logistics and Supply Chain',
        description:
          'Summarization, exception handling support, internal copilots, and routing or reporting workflows informed by real-time system data.',
      },
      {
        title: 'Insurance and B2B Services',
        description:
          'Review automation, internal search, reporting assistants, and intelligent product features tied to day-to-day operations.',
      },
    ],
    benefits: [
      'Applied AI delivery focused on workflows and product outcomes',
      'Strong system integration across data, permissions, and delivery roadmap',
      'Senior engineering involvement in architecture, evaluation, and implementation',
      'Production readiness with observability, fallback logic, and cost controls',
      'Clear ownership from use-case definition through post-launch improvement',
    ],
  },
  cleveland: {
    slug: 'cleveland',
    city: 'Cleveland',
    state: 'Ohio',
    region: 'Cleveland and the Northeast Ohio region',
    heroTitle: 'AI Software Development Company in Cleveland',
    heroDescription:
      'Syntecho provides AI software development services for businesses in Cleveland and across the Northeast Ohio region. We build applied AI systems that improve product workflows, reduce manual operations, and support real business use cases in demanding environments.',
    metadataDescription:
      'Syntecho provides AI software development services for Cleveland businesses building automation, data workflows, and AI-powered product features.',
    keywords: 'ai software development Cleveland, AI automation Cleveland, generative AI development Cleveland',
    documentContent: aiSoftwareDocumentContentBySlug.cleveland,
    noIndex: true,
    introTitle: 'AI Software Development for Cleveland Businesses',
    introParagraphs: [
      'Many Cleveland teams are looking for practical AI applications that improve operations, manufacturing workflows, healthcare processes, and decision-making without becoming isolated experiments. Syntecho builds AI software that connects to your operational systems, data sources, and product surfaces so the result is useful in production rather than limited to a demo.',
      'We support generative AI features, document processing, workflow automation, decision support, and data-assisted product experiences where reliability, security, and maintainability are part of the build from day one.',
    ],
    industries: [
      {
        title: 'Manufacturing and Industrial Operations',
        description:
          'Document extraction, workflow support, anomaly review tooling, and decision-assist systems connected to operational data.',
      },
      {
        title: 'Healthcare and Health-Tech',
        description:
          'Review automation, workflow support, internal search, and intelligent operations software connected to clinical or administrative systems.',
      },
      {
        title: 'B2B and Operations Teams',
        description:
          'Exception handling support, summarization, internal copilots, and reporting workflows informed by real-time system data.',
      },
    ],
    benefits: [
      'Applied AI delivery focused on workflows and product outcomes',
      'Strong system integration across data, permissions, and delivery roadmap',
      'Senior engineering involvement in architecture, evaluation, and implementation',
      'Production readiness with observability, fallback logic, and cost controls',
      'Clear ownership from use-case definition through post-launch improvement',
    ],
  },
  dallas: {
    slug: 'dallas',
    city: 'Dallas',
    state: 'Texas',
    region: 'Dallas-Fort Worth and North Texas',
    heroTitle: 'AI Software Development Company in Dallas',
    heroDescription:
      'Syntecho provides AI software development services for businesses in Dallas-Fort Worth and across North Texas. We build applied AI systems that improve product workflows, reduce manual operations, and support real business use cases in demanding environments.',
    metadataDescription:
      'Syntecho provides AI software development services for Dallas businesses building automation, data workflows, and AI-powered product features.',
    keywords: 'ai software development Dallas, AI automation Dallas, generative AI development Dallas',
    documentContent: aiSoftwareDocumentContentBySlug.dallas,
    noIndex: true,
    introTitle: 'AI Software Development for Dallas Businesses',
    introParagraphs: [
      'Many Dallas teams are looking for practical AI applications that improve operations, manufacturing workflows, healthcare processes, and decision-making without becoming isolated experiments. Syntecho builds AI software that connects to your operational systems, data sources, and product surfaces so the result is useful in production rather than limited to a demo.',
      'We support generative AI features, document processing, workflow automation, decision support, and data-assisted product experiences where reliability, security, and maintainability are part of the build from day one.',
    ],
    industries: [
      {
        title: 'Manufacturing and Industrial Operations',
        description:
          'Document extraction, workflow support, anomaly review tooling, and decision-assist systems connected to operational data.',
      },
      {
        title: 'Healthcare and Health-Tech',
        description:
          'Review automation, workflow support, internal search, and intelligent operations software connected to clinical or administrative systems.',
      },
      {
        title: 'B2B and Operations Teams',
        description:
          'Exception handling support, summarization, internal copilots, and reporting workflows informed by real-time system data.',
      },
    ],
    benefits: [
      'Applied AI delivery focused on workflows and product outcomes',
      'Strong system integration across data, permissions, and delivery roadmap',
      'Senior engineering involvement in architecture, evaluation, and implementation',
      'Production readiness with observability, fallback logic, and cost controls',
      'Clear ownership from use-case definition through post-launch improvement',
    ],
  },
  houston: {
    slug: 'houston',
    city: 'Houston',
    state: 'Texas',
    region: 'Houston and the Gulf Coast region',
    heroTitle: 'AI Software Development Company in Houston',
    heroDescription:
      'Syntecho provides AI software development services for businesses in Houston and across the Gulf Coast region. We build applied AI systems that improve product workflows, reduce manual operations, and support real business use cases in demanding environments.',
    metadataDescription:
      'Syntecho provides AI software development services for Houston businesses building automation, data workflows, and AI-powered product features.',
    keywords: 'ai software development Houston, AI automation Houston, generative AI development Houston',
    documentContent: aiSoftwareDocumentContentBySlug.houston,
    noIndex: true,
    introTitle: 'AI Software Development for Houston Businesses',
    introParagraphs: [
      'Many Houston teams are looking for practical AI applications that improve operations, field workflows, healthcare processes, and decision-making without becoming isolated experiments. Syntecho builds AI software that connects to your operational systems, data sources, and product surfaces so the result is useful in production rather than limited to a demo.',
      'We support generative AI features, document processing, workflow automation, decision support, and data-assisted product experiences where reliability, security, and maintainability are part of the build from day one.',
    ],
    industries: [
      {
        title: 'Energy and Field Operations',
        description:
          'Document extraction, workflow support, anomaly review tooling, and decision-assist systems connected to operational and sensor data.',
      },
      {
        title: 'Healthcare and Health-Tech',
        description:
          'Review automation, workflow support, internal search, and intelligent operations software connected to clinical or administrative systems.',
      },
      {
        title: 'Logistics and Industrial Teams',
        description:
          'Exception handling support, summarization, internal copilots, and reporting workflows informed by real-time system data.',
      },
    ],
    benefits: [
      'Applied AI delivery focused on workflows and product outcomes',
      'Strong system integration across data, permissions, and delivery roadmap',
      'Senior engineering involvement in architecture, evaluation, and implementation',
      'Production readiness with observability, fallback logic, and cost controls',
      'Clear ownership from use-case definition through post-launch improvement',
    ],
  },
  'new-york': {
    slug: 'new-york',
    city: 'New York',
    state: 'New York',
    region: 'New York City and the Tri-State area',
    heroTitle: 'AI Software Development Company in New York',
    heroDescription:
      'Syntecho provides AI software development services for businesses in New York City and across the Tri-State area. We build applied AI systems that improve product workflows, reduce manual operations, and support real business use cases beyond demos.',
    metadataDescription:
      'Syntecho provides AI software development services for New York businesses building automation, data workflows, and AI-powered product features.',
    keywords: 'ai software development New York, AI automation NYC, generative AI development New York',
    documentContent: aiSoftwareDocumentContentBySlug['new-york'],
    introTitle: 'AI Software Development for New York Businesses',
    introParagraphs: [
      'Many New York teams are under pressure to apply AI in ways that actually improve delivery, decision-making, and customer experience. Syntecho builds AI software that connects to your operational systems, data sources, and product surfaces so the result is useful in production rather than isolated in a prototype.',
      'We support generative AI features, document processing, workflow automation, decision support, and data-assisted product experiences where reliability, security, and maintainability are part of the build from day one.',
    ],
    industries: [
      {
        title: 'Fintech',
        description:
          'AI-assisted reviews, document extraction, anomaly detection support, internal research tools, and structured workflow automation.',
      },
      {
        title: 'Media and Content Operations',
        description:
          'Summarization, tagging, workflow support, content operations tooling, and advertising-related data workflows.',
      },
      {
        title: 'SaaS and Professional Services',
        description:
          'Copilots, support automation, internal search, reporting assistants, and intelligent product features tied to day-to-day operations.',
      },
    ],
    benefits: [
      'Applied AI delivery focused on workflows and product outcomes',
      'Strong product integration across systems, data, permissions, and roadmap',
      'Senior engineering involvement in architecture, evaluation, and implementation',
      'Production readiness with observability, fallback logic, and cost controls',
      'Clear ownership from use-case definition through post-launch improvement',
    ],
  },
  tampa: {
    slug: 'tampa',
    city: 'Tampa',
    state: 'Florida',
    region: 'the Tampa Bay Area',
    heroTitle: 'AI Software Development Company in Tampa, FL',
    heroDescription:
      'Syntecho provides AI software development services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions.',
    metadataDescription:
      'Syntecho specializes in AI software development in Tampa, offering innovative solutions tailored to your business and growth goals.',
    keywords: 'ai software development Tampa, ai software development Florida, machine learning Tampa Bay',
    documentContent: aiSoftwareDocumentContentBySlug.tampa,
    introTitle: 'AI Software Development for Tampa Businesses',
    introParagraphs: [
      'Tampa is home to growing companies across finance, cybersecurity, and logistics. Syntecho builds custom AI software that addresses the operational challenges of these industries, from fraud detection and risk scoring to intelligent routing, automation, and anomaly review.',
      'We build production-grade AI systems using machine learning, natural language processing, and workflow automation, integrated into the systems your team already uses every day.',
    ],
    industries: [
      {
        title: 'Finance',
        description:
          'Credit decisioning support, fraud detection, financial document workflows, and AI-assisted internal operations.',
      },
      {
        title: 'Cybersecurity',
        description:
          'Threat triage support, anomaly review, signal correlation workflows, and analyst-assist automation.',
      },
      {
        title: 'Logistics',
        description:
          'Delivery planning support, shipment exception workflows, demand forecasting, and operational reporting automation.',
      },
    ],
    benefits: [
      'Industry-aware AI delivery for finance, cybersecurity, and logistics teams',
      'Custom solutions built around your workflows instead of generic demos',
      'Scalable engineering with full code ownership and no vendor lock-in',
      'Reliable deployment with system integration, review loops, and observability',
      'Ongoing support for iteration, optimization, and business adoption',
    ],
  },
  orlando: {
    slug: 'orlando',
    city: 'Orlando',
    state: 'Florida',
    region: 'Central Florida',
    heroTitle: 'AI Software Development Company in Orlando, FL',
    heroDescription:
      'Syntecho provides AI software development services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions.',
    metadataDescription:
      'Syntecho specializes in AI software development in Orlando, helping Central Florida businesses build practical AI systems and automations.',
    keywords: 'ai software development Orlando, AI development Central Florida, machine learning Orlando',
    documentContent: aiSoftwareDocumentContentBySlug.orlando,
    introTitle: 'AI Software Development for Orlando Businesses',
    introParagraphs: [
      'Orlando is home to growing companies across tourism, hospitality, and simulation technology. Syntecho builds custom AI software that addresses the distinct challenges of these industries, from recommendation engines and pricing workflows to AI-driven training systems and predictive analytics.',
      'We build production-grade AI solutions using large language models, machine learning pipelines, and computer vision systems that fit into your existing workflow stack and infrastructure.',
    ],
    industries: [
      {
        title: 'Tourism',
        description:
          'Personalization, pricing support, demand forecasting, visitor workflow automation, and intelligent customer support.',
      },
      {
        title: 'Hospitality',
        description:
          'Occupancy forecasting, staffing support, guest-service automation, and operational process improvement.',
      },
      {
        title: 'Simulation Technology',
        description:
          'Adaptive learning systems, scenario generation support, AI-enhanced training workflows, and data-driven simulation tooling.',
      },
    ],
    benefits: [
      'Industry-aware AI delivery for tourism, hospitality, and simulation-focused businesses',
      'Custom solutions built around your workflows instead of generic demos',
      'Scalable engineering with full code ownership and no vendor lock-in',
      'Reliable deployment with system integration, review loops, and observability',
      'Ongoing support for iteration, optimization, and business adoption',
    ],
  },
  nashville: {
    slug: 'nashville',
    city: 'Nashville',
    state: 'Tennessee',
    region: 'Middle Tennessee',
    heroTitle: 'AI Software Development Company in Nashville, TN',
    heroDescription:
      'Syntecho provides AI software development services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions.',
    metadataDescription:
      'Syntecho specializes in AI software development in Nashville, helping healthcare, logistics, and product teams ship real AI systems.',
    keywords: 'AI software development Nashville, machine learning Tennessee, AI development Nashville',
    documentContent: aiSoftwareDocumentContentBySlug.nashville,
    introTitle: 'AI Software Development for Nashville Businesses',
    introParagraphs: [
      'Nashville sits at the intersection of healthcare, entertainment, and commerce. Syntecho builds production-ready AI systems for organizations that need more than prototypes, including workflow support, predictive models, internal copilots, and AI-enabled product features.',
      'Our engineers combine machine learning, natural language processing, and software engineering discipline to build AI systems that are accurate, maintainable, and useful in real business operations.',
    ],
    industries: [
      {
        title: 'Healthcare IT',
        description:
          'Clinical documentation support, operational review automation, internal search, and workflow tooling for healthcare technology teams.',
      },
      {
        title: 'Music Tech',
        description:
          'Recommendation support, catalog workflows, metadata enrichment, content operations tooling, and rights-related automation.',
      },
      {
        title: 'Logistics',
        description:
          'Load matching support, route optimization workflows, carrier performance insights, and demand forecasting.',
      },
    ],
    benefits: [
      'Applied AI delivery aligned with healthcare, logistics, and product workflows',
      'Custom systems built around your data, business logic, and operational constraints',
      'Scalable engineering with full code ownership and transparent implementation',
      'Reliable deployment with observability, evaluation, and human review loops',
      'Ongoing support for retraining, optimization, and production improvement',
    ],
  },
  raleigh: {
    slug: 'raleigh',
    city: 'Raleigh',
    state: 'North Carolina',
    region: 'the Research Triangle',
    heroTitle: 'AI Software Development Company in Raleigh, NC',
    heroDescription:
      'Syntecho provides AI software development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions.',
    metadataDescription:
      'Syntecho specializes in AI software development in Raleigh, helping Research Triangle teams build applied AI systems beyond proofs of concept.',
    keywords: 'AI software development Raleigh, AI development North Carolina, machine learning Raleigh',
    documentContent: aiSoftwareDocumentContentBySlug.raleigh,
    introTitle: 'AI Software Development for Raleigh Businesses',
    introParagraphs: [
      'Raleigh sits inside one of the most concentrated technology and research ecosystems in the country. Syntecho builds production-ready AI systems for organizations that need real-world performance, including NLP pipelines, predictive analytics, internal copilots, and workflow automation.',
      'Our engineers combine machine learning expertise with software engineering rigor to deliver AI systems that are accurate, explainable, and maintainable rather than interesting but isolated experiments.',
    ],
    industries: [
      {
        title: 'Biotech',
        description:
          'Research automation, data review workflows, intelligent document handling, and decision-support systems connected to scientific operations.',
      },
      {
        title: 'Research Institutions',
        description:
          'Large-dataset processing, literature review support, summarization workflows, and structured insight extraction.',
      },
      {
        title: 'Enterprise Technology',
        description:
          'AI-enabled product features, internal operations automation, copilots, and next-generation workflow tooling.',
      },
    ],
    benefits: [
      'Applied AI delivery aligned with research, biotech, and enterprise technology workflows',
      'Custom systems built around your data, business logic, and operational constraints',
      'Scalable engineering with full code ownership and transparent implementation',
      'Reliable deployment with observability, evaluation, and human review loops',
      'Ongoing support for retraining, optimization, and production improvement',
    ],
  },
  'west-palm-beach': {
    slug: 'west-palm-beach',
    city: 'West Palm Beach',
    state: 'Florida',
    region: 'South Florida',
    heroTitle: 'AI Software Development Company in West Palm Beach, FL',
    heroDescription:
      'Syntecho provides AI software development services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions.',
    metadataDescription:
      'Syntecho specializes in AI software development in West Palm Beach, helping South Florida businesses deploy practical AI systems and automations.',
    keywords:
      'ai software development West Palm Beach, ai software development South Florida, ai development Boca Raton, ai development Fort Lauderdale',
    documentContent: aiSoftwareDocumentContentBySlug['west-palm-beach'],
    introTitle: 'AI Software Development for South Florida Businesses',
    introParagraphs: [
      'Artificial intelligence is reshaping how West Palm Beach businesses operate, compete, and serve customers. Syntecho designs and builds custom AI-powered software, including machine learning models, intelligent automation systems, document workflows, and predictive analytics tools tailored to real business needs.',
      'From AI-driven clinical workflows and fraud detection support to property valuation models and automated document processing, we build systems that augment your team and reduce manual overhead across operations.',
    ],
    industries: [
      {
        title: 'Healthcare',
        description:
          'Clinical workflow support, patient-service automation, document handling, predictive models, and intelligent triage tooling.',
      },
      {
        title: 'Financial Services',
        description:
          'Fraud detection support, risk modeling workflows, automated reporting, and AI-assisted financial operations.',
      },
      {
        title: 'Real Estate',
        description:
          'Property valuation support, lead scoring workflows, market analysis, and operational process automation for real estate teams.',
      },
    ],
    benefits: [
      'Strong regional fit for healthcare, finance, and real estate workflows',
      'Custom AI systems built around your operations instead of generic demos',
      'Scalable engineering with full code ownership and transparent delivery',
      'Reliable deployment with integrations, observability, and human review points',
      'Ongoing support for optimization, adoption, and iterative improvement',
    ],
  },
}

export function getAICityMetadata(config: AICityPageConfig): Metadata {
  const title = config.documentContent?.metadataTitle ?? `AI Software Development Company in ${config.city} | Syntecho`
  const description = config.documentContent?.metadataDescription ?? config.metadataDescription
  const url = `https://www.syntecho.com/ai-software-development/${config.slug}`

  return {
    alternates: {
      canonical: `/ai-software-development/${config.slug}`,
    },
    title,
    description,
    keywords: config.keywords,
    robots: config.noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : undefined,
    openGraph: {
      title,
      description,
      type: 'website',
      url,
      images: ogImage(title, `/ai-software-development/${config.slug}`),
    },
  }
}
