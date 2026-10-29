import type {
  AutomotiveServiceIconKey,
  AutomotiveSoftwareDevelopmentPageConfig,
} from '@/components/automotive-software-development/automotive-software-development-page'

function serviceIcon(icon: AutomotiveServiceIconKey) {
  return icon
}

function buildAutomotiveCityPage({
  city,
  slug,
  region,
  trustRegion,
  workWithAnswer,
  ctaDescription,
}: {
  city: string
  slug: string
  region: string
  trustRegion: string
  workWithAnswer: string
  ctaDescription: string
}): AutomotiveSoftwareDevelopmentPageConfig {
  return {
    hero: {
      breadcrumbLabel: `Automotive Software Development in ${city}`,
      badge: `Automotive Software Development · ${city}`,
      heading: `Automotive Software Development in ${city}`,
      description:
        `A dealer site that is not tied to your inventory and DMS just sits there. Syntecho is a ${city} automotive software company that builds websites, platforms, and integrations for the automotive industry, scoped to how you sell and service for ${region} teams.`,
      bullets: [
        'Dealer websites and web platforms tied to your inventory',
        'DMS and systems integration, so data stays in sync',
        `${region} context, from discovery to launch and support`,
      ],
      ctaLabel: 'Talk to Us About Your Automotive Project',
      ctaMicrocopy: 'Automotive-focused · Industry-aware · Build and support',
      trustStats: [
        { value: '50+ Automotive Projects Delivered', valueClassName: 'text-lg md:text-xl' },
        { value: 'Industry-Focused · Built for Automotive, Not Generic', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Cycle · Discovery · Design · Build · Launch', valueClassName: 'text-base md:text-lg' },
        { value: `${trustRegion} · Regional Context`, valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      `A generic web shop does not know DMS feeds or automotive workflows. As a ${city} automotive software company, we build for how dealerships and automotive businesses actually run.`,
    painPoints: {
      title: 'Why Automotive Sites and Software Fall Short',
      description:
        'Plenty of automotive sites look fine but do not support sales well. They break when the site is not tied to inventory, listings do not match the DMS, and a generic build never understood automotive workflows. Here is where it falls short.',
      items: [
        {
          title: 'A site disconnected from sales.',
          description:
            'It looks fine but is not tied to inventory or the customer journey, so it just sits there.',
        },
        {
          title: 'Inventory out of sync.',
          description:
            'Listings do not match the DMS, so shoppers see stale or wrong vehicles and lose trust.',
        },
        {
          title: 'Generic build.',
          description:
            'A generic web shop does not understand DMS, inventory feeds, or automotive workflows.',
        },
        {
          title: 'No integration path.',
          description:
            'The tools do not connect to the DMS and data you already run on, so everything stays manual.',
        },
      ],
      footer:
        'Automotive software development closes the gap: a site tied to inventory, DMS integration, and a build shaped around how you sell.',
    },
    services: {
      title: `Connected Technology Services for Automotive Businesses in ${city}`,
      description:
        'Beyond automotive software development — the mobile, AI, data, logistics, security, and cloud services that support connected vehicles and mobility operations.',
      items: [
        {
          title: 'Mobile App Development',
          description:
            'Build mobile applications for drivers, customers, fleet operators, dealers, and automotive service teams.',
          href: `/mobile-app-development/${slug}`,
          icon: serviceIcon('smartphone'),
        },
        {
          title: 'AI Software Development',
          description:
            'Add intelligent automation, predictive capabilities, and AI-powered features to automotive platforms.',
          href: `/ai-software-development/${slug}`,
          icon: serviceIcon('brain'),
        },
        {
          title: 'Data Analytics',
          description:
            'Transform vehicle, fleet, customer, and operational data into actionable business insights.',
          href: `/data-analytics/${slug}`,
          icon: serviceIcon('bar-chart-3'),
        },
        {
          title: 'Logistics Software Development',
          description:
            'Develop fleet, routing, transportation, and supply-chain systems for connected mobility operations.',
          href: `/logistics-software-development/${slug}`,
          icon: serviceIcon('truck'),
        },
        {
          title: 'IT Security Services',
          description:
            'Protect connected applications, infrastructure, vehicle data, and automotive business systems.',
          href: `/it-security-services/${slug}`,
          icon: serviceIcon('shield'),
        },
        {
          title: 'Cloud Migration',
          description:
            'Move automotive platforms and data to secure, scalable cloud infrastructure.',
          href: `/cloud-migration/${slug}`,
          icon: serviceIcon('cloud'),
        },
      ],
    },
    differentiators: {
      title: 'Why Teams Build Their Automotive Software With Syntecho',
      items: [
        {
          title: 'Automotive-Focused Builders.',
          description:
            'We build web and software for the automotive industry, not generic sites that ignore your DMS.',
        },
        {
          title: 'Inventory-Aware.',
          description:
            'Your site and tools stay tied to your inventory and listings, not a static brochure.',
        },
        {
          title: 'Integration-Ready.',
          description:
            'Built to connect with your DMS, feeds, and the systems you already run on.',
        },
        {
          title: 'Ownership · Set in the Contract.',
          description:
            'Ownership and source-code access are defined in the agreement for the site, platform, and code we build.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery',
          description:
            'Your automotive business, systems (DMS/inventory), and goals. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'UX, site/platform structure, and integration architecture. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'The site/platform and modules built in sprints. Deliverable: working increments each sprint.',
        },
        {
          number: '04',
          title: 'Integrate',
          description:
            'Connect DMS, inventory feeds, and the systems you run on, then migrate data. Deliverable: integrated platform and data.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'Deploy, host, monitor, and iterate. Deliverable: live platform, support, and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tech Stack',
      tabs: [
        { label: 'Web / Frontend', items: ['React', 'Next.js', 'TypeScript', 'Responsive UI'] },
        { label: 'Backend', items: ['Python', 'Node.js', '.NET', 'REST/GraphQL APIs', 'PostgreSQL'] },
        { label: 'Automotive Integrations', items: ['DMS (CDK, Reynolds)', 'Inventory feeds', 'Parts catalogs', 'Telematics APIs'] },
        { label: 'Data / Inventory', items: ['Inventory and listings data', 'Feeds', 'Syndication', 'SRP/VDP'] },
        { label: 'Deployment', items: ['Cloud hosting', 'CDN', 'Docker', 'CI/CD', 'Monitoring'] },
        { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'PII handling', 'Access controls', 'Audit logging'] },
      ],
    },
    caseStudy: {
      title: 'Review Automotive Software Delivery Across Dealer Platforms and Connected Systems',
      description:
        'See how we approach automotive software delivery for dealer websites, connected platforms, operational integrations, and modernization work shaped around real business systems.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Automotive Software Development in ${city}`,
      items: [
        {
          question: 'What is automotive software development, and how is it different from a generic web shop?',
          answer:
            `We build websites, platforms, and apps for the automotive industry: dealer sites, inventory, DMS integrations, and customer portals. The difference from a generic web shop is that we understand DMS, inventory feeds, and automotive workflows. Web development for the automotive industry in ${city} is one part of that.`,
        },
        {
          question: 'What can you build for an automotive business?',
          answer:
            'Dealer websites and web platforms, inventory and listings (SRP/VDP), DMS and systems integrations, customer portals and apps, digital retail and eCommerce, and custom modules.',
        },
        {
          question: 'Do you integrate with our DMS?',
          answer:
            'Yes, through the available APIs and feeds (for example CDK, Reynolds, and others), inventory feeds, parts, and telematics. The specific integrations depend on the access and terms your DMS vendor allows, and we do not claim official partner status without confirming it.',
        },
        {
          question: 'Do you guarantee more leads or sales?',
          answer:
            'No. The result depends on your market, traffic, and processes, so we do not promise a lead or sales number. What we build is a well-structured, integrated site or platform, without “sell more cars overnight” claims.',
        },
        {
          question: 'Do we own the site and the code?',
          answer:
            'Ownership and source-code access are set in the contract. Third-party service licenses can affect some platform components, so the agreement is the source of truth rather than a generic website promise.',
        },
        {
          question: `Do you work with ${city} automotive businesses?`,
          answer: workWithAnswer,
        },
        {
          question: 'Can you take over our existing site or platform?',
          answer:
            'Yes. We audit the current site and integrations, then fix, rebuild, and extend. We can pick up a project from another vendor.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with discovery on your automotive business and systems (DMS and inventory), then move into design and sprint-based build with demos.',
        },
      ],
    },
    finalCta: {
      title: 'Build Automotive Software Around Your Inventory',
      description: ctaDescription,
      ctaLabel: 'Talk to Us About Your Automotive Project',
    },
  }
}

export const automotiveCityPages: Record<string, AutomotiveSoftwareDevelopmentPageConfig> = {
  orlando: buildAutomotiveCityPage({
    city: 'Orlando',
    slug: 'orlando',
    region: 'Orlando and Central Florida',
    trustRegion: 'Orlando / Central Florida',
    workWithAnswer:
      'Yes. We work with Orlando and Central Florida dealers and dealer groups, aftermarket and parts businesses, auto service shops, and fleets, with onsite time by arrangement when needed and feasible.',
    ctaDescription:
      'Tell us where you are: a new dealer site, an inventory or DMS integration, or a platform to replace. We will scope it around your systems for Orlando and Central Florida automotive teams.',
  }),
  tampa: buildAutomotiveCityPage({
    city: 'Tampa',
    slug: 'tampa',
    region: 'Tampa and Tampa Bay',
    trustRegion: 'Tampa / Tampa Bay',
    workWithAnswer:
      'Yes. We work with Tampa and Tampa Bay dealers and dealer groups, aftermarket and parts businesses, auto service shops, and fleets, with onsite time by arrangement when needed and feasible.',
    ctaDescription:
      'Tell us where you are: a new dealer site, an inventory or DMS integration, or a platform to replace. We will scope it around your systems for Tampa and Tampa Bay automotive teams.',
  }),
  raleigh: buildAutomotiveCityPage({
    city: 'Raleigh',
    slug: 'raleigh',
    region: 'Raleigh and Research Triangle',
    trustRegion: 'Raleigh / Research Triangle',
    workWithAnswer:
      'Yes. We work with Raleigh and Research Triangle dealers and dealer groups, aftermarket and parts businesses, auto service shops, and fleets, with onsite time by arrangement when needed and feasible.',
    ctaDescription:
      'Tell us where you are: a new dealer site, an inventory or DMS integration, or a platform to replace. We will scope it around your systems for Raleigh and Research Triangle automotive teams.',
  }),
  nashville: buildAutomotiveCityPage({
    city: 'Nashville',
    slug: 'nashville',
    region: 'Nashville and Middle Tennessee',
    trustRegion: 'Nashville / Middle Tennessee',
    workWithAnswer:
      'Yes. We work with Nashville and Middle Tennessee dealers and dealer groups, aftermarket and parts businesses, auto service shops, and fleets, with onsite time by arrangement when needed and feasible.',
    ctaDescription:
      'Tell us where you are: a new dealer site, an inventory or DMS integration, or a platform to replace. We will scope it around your systems for Nashville and Middle Tennessee automotive teams.',
  }),
  'west-palm-beach': buildAutomotiveCityPage({
    city: 'West Palm Beach',
    slug: 'west-palm-beach',
    region: 'West Palm Beach and South Florida',
    trustRegion: 'West Palm Beach / South Florida',
    workWithAnswer:
      'Yes. We work with West Palm Beach and South Florida dealers and dealer groups, aftermarket and parts businesses, auto service shops, and fleets, with onsite time by arrangement when needed and feasible.',
    ctaDescription:
      'Tell us where you are: a new dealer site, an inventory or DMS integration, or a platform to replace. We will scope it around your systems for West Palm Beach and South Florida automotive teams.',
  }),
}
