import type { LogisticsSoftwareDevelopmentPageConfig } from '@/components/logistics-software-development/logistics-software-development-page'

const caseStudy = {
  title: 'Review Logistics Software Delivery Across Supply Chain Systems',
  description:
    'See how Syntecho approaches logistics software delivery across transportation workflows, warehouse operations, operational integrations, and modernization work.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<LogisticsSoftwareDevelopmentPageConfig['caseStudy']>

const trustStats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: 'Operations-First', label: 'Built Around How Freight Moves' },
  { value: 'Full-Stack', label: 'TMS · WMS · Fleet · Tracking · EDI' },
  { value: 'Integration-Ready', label: 'Carriers · EDI · ERP · Tracking APIs' },
]

function logisticsServices(citySlug: string) {
  return [
    {
      title: 'ERP Software Development',
      description:
        'Build ERP systems that connect inventory, procurement, warehousing, fulfillment, finance, and logistics workflows.',
      href: `/erp-software-development/${citySlug}`,
      icon: 'database',
    },
    {
      title: 'Mobile App Development',
      description:
        'Create mobile applications for drivers, warehouse teams, dispatchers, customers, and field operations.',
      href: `/mobile-app-development/${citySlug}`,
      icon: 'smartphone',
    },
    {
      title: 'AI Software Development',
      description:
        'Add route optimization, demand forecasting, intelligent automation, and predictive logistics capabilities.',
      href: `/ai-software-development/${citySlug}`,
      icon: 'bot',
    },
    {
      title: 'Data Analytics',
      description:
        'Transform fleet, shipment, inventory, delivery, and operational data into actionable supply chain insights.',
      href: `/data-analytics/${citySlug}`,
      icon: 'bar-chart-3',
    },
    {
      title: 'Cloud Migration',
      description:
        'Move logistics platforms, applications, and operational data to secure and scalable cloud infrastructure.',
      href: `/cloud-migration/${citySlug}`,
      icon: 'cloud',
    },
    {
      title: 'Enterprise Software Development',
      description:
        'Connect logistics systems with organization-wide applications, departments, workflows, and business data.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: 'building-2',
    },
  ] satisfies LogisticsSoftwareDevelopmentPageConfig['services']['items']
}

function buildPage(config: LogisticsSoftwareDevelopmentPageConfig): LogisticsSoftwareDevelopmentPageConfig {
  return config
}

export const logisticsSoftwareDevelopmentCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Logistics Software Development in Orlando',
      badge: 'Logistics Software · Orlando',
      heading: 'Logistics Software Development in Orlando',
      description:
        'In logistics, the screen is the easy part. The hard part is keeping carrier and warehouse data aligned in real time. Syntecho is an Orlando logistics software development company that builds transportation and warehouse tools around how your freight actually moves.',
      bullets: [
        'TMS and WMS tools shaped around your dispatch and warehouse routines',
        'Carrier APIs and EDI connected to the systems you already use',
        'Shipment status your team and customers can check without making calls',
      ],
      ctaLabel: 'Talk to Us About Your Logistics Project',
      ctaMicrocopy: 'Logistics software · Integration-ready',
      trustStats,
      trustSummary:
        'Our logistics software development services in Orlando start with your dispatch and warehouse workflows, not with a feature list.',
    },
    trustLine:
      'We build tools that improve visibility and give your team more options. Results depend on your carriers and data, so we do not promise on-time percentages.',
    painPoints: {
      title: 'Where Logistics Software Falls Short',
      description:
        'Picture a regional 3PL running two warehouses along the I-4 corridor for a dozen e-commerce brands. Orders arrive by EDI from some clients and by spreadsheet from others. Dispatch relies on a whiteboard and phone calls. To answer a client asking where a pallet is, someone logs in to four carrier portals one at a time. The team knows the operation, but the software forces them to piece the status together manually.',
      items: [
        {
          title: 'Does not fit operations.',
          description:
            'The system expects a dispatch flow your team does not use, so they plan the day in spreadsheets.',
        },
        {
          title: 'No carrier or EDI integration.',
          description:
            'Without carrier and EDI links, order and shipment data is re-entered and can drift out of sync.',
        },
        {
          title: 'No real-time visibility.',
          description:
            'Status stays in carrier portals, so exceptions may surface only when a customer calls.',
        },
        {
          title: 'Hard to change or scale.',
          description: 'Adding a new client or carrier can require custom rework each time.',
        },
      ],
      footer:
        'Custom logistics software development in Orlando starts with those daily routines, then connects them to the carriers and clients you work with.',
    },
    services: {
      title: 'Logistics & Supply Chain Technology Services in Orlando',
      description:
        'Beyond logistics software development — the ERP, mobile, AI, data, cloud, and enterprise services that help Orlando businesses connect transportation, inventory, warehousing, and supply chain operations.',
      items: logisticsServices('orlando'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Logistics Software Development Company in Orlando',
          description:
            'Warehouse and transportation workflows sit with one team, so order data can stay consistent from receiving through delivery.',
        },
        {
          title: 'Operations-First',
          description:
            'We spend time with dispatchers and warehouse leads before designing a screen, then test the designs with the people who will use them.',
        },
        {
          title: 'Visibility by Design',
          description:
            'Shipment status is part of the data model from the first release rather than a report added later.',
        },
        {
          title: 'Integration-Ready',
          description:
            'Carrier and ERP connections help the software fit into your supply chain instead of sitting beside it.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our logistics software development process in Orlando has five stages, each ending with a deliverable your operations leads can review.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Operations',
          description:
            'We review your workflows and the partners you exchange data with. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'We review screens with dispatch and warehouse staff and define an integration plan for carriers and EDI. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We deliver working software in each sprint and demo it to the people who will use it. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'We connect carrier and tracking feeds and test them with real shipments. Deliverable: an integrated, tested platform.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'We roll out by site or client in phases, then continue work on a shared roadmap. Deliverable: live platform and support.',
        },
      ],
    },
    techStack: {
      title: 'Technology and Integrations',
      description:
        'We work with the standards and platforms your partners already use and design around the interfaces they provide.',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'maps and dashboards'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', 'REST/GraphQL'] },
        {
          label: 'Logistics Integrations',
          items: ['EDI (X12, EDIFACT)', 'carrier APIs', 'tracking', 'rating'],
        },
        {
          label: 'Platforms / ERP',
          items: ['SAP TM', 'Manhattan', 'visibility platforms such as project44', 'ERP connectors'],
        },
        {
          label: 'Data / Maps',
          items: ['PostgreSQL', 'PostGIS', 'routing and geospatial', 'event streams'],
        },
        {
          label: 'Cloud / Security',
          items: ['AWS', 'Azure', 'GCP', 'real-time pipelines', 'encryption'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What makes logistics software different from general software?',
          answer:
            'Logistics software has to exchange data with carriers and customers in near real time, often through EDI and carrier APIs, and it has to match how dispatch and warehouse teams work. Products without those requirements fit general software development, while dealer and DMS software falls under automotive software development.',
        },
        {
          question: 'What can you build for a logistics company?',
          answer:
            'Transportation and warehouse management systems, fleet and route optimization, shipment tracking and visibility, freight rating, last-mile delivery tools, and EDI, carrier, and ERP integrations.',
        },
        {
          question: 'Do you integrate with carriers, EDI, and our ERP?',
          answer:
            'Yes, through EDI (X12 and EDIFACT), carrier APIs, tracking and rating services, and ERP connectors. What is possible depends on each platform\'s access terms, and we do not claim partner status we do not hold.',
        },
        {
          question: 'Do you guarantee efficiency gains or on-time delivery?',
          answer:
            'No. Results depend on your operations, carriers, and data quality. We build tools for visibility and automation and are clear about what they can and cannot change.',
        },
        {
          question: 'Do we own the logistics software and the code?',
          answer:
            'Ownership of the platform, the source code we write, and your data is defined in your contract, while carrier, EDI, and third-party licenses remain with their providers.',
        },
        {
          question: 'Do you work with local logistics companies?',
          answer:
            'Yes. We work with 3PLs, carriers, warehouses and distributors, freight brokers, and e-commerce fulfillment operations across Central Florida. On-site sessions can be arranged.',
        },
        {
          question: 'Can you start with an MVP or take over an existing build?',
          answer:
            'Yes. We can start with discovery and an MVP, or audit an existing platform and strengthen its integrations and tracking before adding features.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about your operations and the partners you exchange data with. Design and sprint-based development with regular demos follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build Logistics Software That Fits in Orlando',
      description:
        'Tell us where you are, whether you are replacing a whiteboard or a TMS that never fit. We will scope the work around your operations.',
      ctaLabel: 'Talk to Us About Your Logistics Project',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Logistics Software Development in Tampa',
      badge: 'Logistics Software · Tampa',
      heading: 'Logistics Software Development in Tampa',
      description:
        'Freight moving through a port runs on deadlines set by terminals and steamship lines. Syntecho provides logistics software development services in Tampa that help track those deadlines and connect dispatch with the carriers and customers who need status updates.',
      bullets: [
        'Dispatch and TMS tools built around how your drivers and loads actually move',
        'Terminal and carrier data brought into one view where access is available',
        'Shipment status customers can check themselves, reducing status calls to dispatch',
      ],
      ctaLabel: 'Talk to Us About Your Logistics Project',
      ctaMicrocopy: 'Logistics software · Integration-ready',
      trustStats,
      trustSummary:
        'From drayage and trucking to warehousing and fulfillment, we build for operations that run on tight windows.',
    },
    trustLine:
      'As a Tampa logistics software development company, we build tools that provide earlier warnings and more options. We do not promise on-time rates because those depend on more than software.',
    painPoints: {
      title: 'Where Logistics Software Falls Short',
      description:
        'Picture a drayage carrier moving containers from the port to warehouses along I-75 and I-4. Container availability and last free days live on terminal websites. Appointments are booked manually, and drivers receive assignments by text. Customers call to ask whether their container is out of the yard. Miss a window, and the demurrage bill arrives weeks later. The dispatchers know the operation well. Their tools do not.',
      items: [
        {
          title: 'Does not fit operations.',
          description:
            'The TMS assumes long-haul loads, so container moves are tracked in a spreadsheet alongside it.',
        },
        {
          title: 'No carrier or EDI integration.',
          description:
            'Terminal and steamship line data has to be re-entered before it reaches the dispatch screen.',
        },
        {
          title: 'No real-time visibility.',
          description:
            'A missed container window may appear on the invoice instead of being visible on a dashboard.',
        },
        {
          title: 'Hard to change or scale.',
          description: 'Adding a terminal or customer can mean another login and another manual check.',
        },
      ],
      footer:
        'Custom software development for the logistics industry in Tampa should start with those deadlines and the data sources behind them.',
    },
    services: {
      title: 'Logistics & Supply Chain Technology Services in Tampa',
      description:
        'Beyond logistics software development — the ERP, mobile, AI, data, cloud, and enterprise services that help Tampa businesses connect transportation, inventory, warehousing, and supply chain operations.',
      items: logisticsServices('tampa'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Logistics Software Development Company in Tampa',
          description:
            'Dispatch and integration work sit with one team, so terminal status changes can flow to the screens that depend on them when data feeds are available.',
        },
        {
          title: 'Operations-First',
          description:
            'We review workflows with dispatchers during a real shift before designing anything, then test the designs against live work.',
        },
        {
          title: 'Visibility by Design',
          description:
            'Deadlines and status are part of the data model, so alerts can surface approaching deadlines before they become charges.',
        },
        {
          title: 'Integration-Ready',
          description:
            'Carrier and EDI connections bring outside data into the platform instead of leaving your team to copy it manually.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our logistics software development process in Tampa has five stages, each ending with a deliverable your operations team can review.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Operations',
          description:
            'We review your dispatch routine and the outside systems you rely on for status. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'We review screens with dispatchers and define a plan for each data feed. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We deliver working software in each sprint and show it to the people who will use it. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'We connect data feeds and test them against real loads. Deliverable: an integrated, tested platform.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'We roll out by lane or customer, then continue work on a shared roadmap. Deliverable: live platform and support.',
        },
      ],
    },
    techStack: {
      title: 'Technology and Integrations',
      description: 'We build around the formats and platforms your partners already use.',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'maps and dashboards'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', 'REST/GraphQL'] },
        {
          label: 'Logistics Integrations',
          items: ['EDI (X12, EDIFACT)', 'carrier and terminal APIs', 'tracking', 'rating'],
        },
        {
          label: 'Platforms / ERP',
          items: ['SAP TM', 'Manhattan', 'visibility platforms such as project44', 'ERP connectors'],
        },
        {
          label: 'Data / Maps',
          items: ['PostgreSQL', 'PostGIS', 'routing and geospatial', 'event streams'],
        },
        {
          label: 'Cloud / Security',
          items: ['AWS', 'Azure', 'GCP', 'real-time pipelines', 'encryption'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What makes logistics software different from general software?',
          answer:
            'Logistics software depends on external data from carriers, terminals, and customers, often exchanged through EDI and APIs, and it has to match how dispatch actually operates. Products without those requirements fit general software development, while dealer and DMS software falls under automotive software development.',
        },
        {
          question: 'What can you build for a logistics company?',
          answer:
            'Transportation and warehouse management, drayage and container tracking, fleet and route planning, freight rating, last-mile tools, and EDI, carrier, and ERP integrations.',
        },
        {
          question: 'Do you integrate with carriers, EDI, and our ERP?',
          answer:
            'Yes, through EDI (X12 and EDIFACT), carrier and terminal APIs, tracking services, and ERP connectors. What is possible depends on each provider\'s access terms, and we do not claim partner status we do not hold.',
        },
        {
          question: 'Do you guarantee efficiency gains or on-time delivery?',
          answer:
            'No. Outcomes depend on your operations and partners as much as on software. We build tools that surface problems earlier and reduce manual steps, and we are clear about their limits.',
        },
        {
          question: 'Do we own the logistics software and the code?',
          answer:
            'Ownership of the platform, the source code we write, and your data is defined in your contract, while carrier, EDI, and third-party licenses remain with their providers.',
        },
        {
          question: 'Do you work with local logistics companies?',
          answer:
            'Yes. We work with drayage and trucking carriers, 3PLs, warehouses and distributors, freight brokers, and fulfillment operations across Tampa Bay. On-site sessions can be arranged.',
        },
        {
          question: 'Can you start with an MVP or take over an existing build?',
          answer:
            'Yes. We can begin with discovery and an MVP, or audit your current platform and address issues with its data feeds before adding features.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about your operations and the outside systems you depend on. Design and sprint-based development with regular demos follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build Logistics Software That Fits in Tampa',
      description:
        'Tell us how your operation runs, whether you are tracking containers in spreadsheets or outgrowing your TMS. We will scope the work around it.',
      ctaLabel: 'Talk to Us About Your Logistics Project',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Logistics Software Development in Raleigh',
      badge: 'Logistics Software · Raleigh',
      heading: 'Logistics Software Development in Raleigh',
      description:
        'Some freight cannot simply arrive. It has to arrive at the right temperature, with a record that proves it. Syntecho is a Raleigh logistics software development company that builds warehouse and transportation tools for shipments where the records matter as much as the delivery.',
      bullets: [
        'WMS and TMS tools built around how your team receives and ships',
        'Carrier and sensor data connected to the systems you already use',
        'Shipment records your customers can review without waiting for a separate report',
      ],
      ctaLabel: 'Talk to Us About Your Logistics Project',
      ctaMicrocopy: 'Logistics software · Integration-ready',
      trustStats,
      trustSummary:
        'Our logistics software development services in Raleigh cover distribution and warehousing, including specialty freight that requires a clear chain of records.',
    },
    trustLine:
      'We build the tools and the audit trail. Delivery performance depends on your carriers and operations, so we do not promise on-time rates.',
    painPoints: {
      title: 'Where Logistics Software Falls Short',
      description:
        'Picture a specialty 3PL near the I-40 and I-85 split that stores and ships temperature-sensitive supplies for biotech clients. Lot numbers and expiry dates live in a spreadsheet next to the WMS. Temperature loggers are downloaded after delivery, and the readings are emailed to clients as attachments. When a sponsor asks for the full record on one shipment, assembling it takes most of a day.',
      items: [
        {
          title: 'Does not fit operations.',
          description: 'The WMS handles pallets well but has no place for lots or expiry dates.',
        },
        {
          title: 'No carrier or EDI integration.',
          description:
            'Carrier updates and sensor readings arrive in different formats, so someone has to combine them manually.',
        },
        {
          title: 'No real-time visibility.',
          description:
            'A temperature issue in transit may appear only after delivery, when it is too late to act.',
        },
        {
          title: 'Hard to change or scale.',
          description:
            'Each new client can bring a different reporting format and another manual export.',
        },
      ],
      footer:
        'Custom logistics software development in Raleigh should treat those records as part of the shipment rather than paperwork added afterward.',
    },
    services: {
      title: 'Logistics & Supply Chain Technology Services in Raleigh',
      description:
        'Beyond logistics software development — the ERP, mobile, AI, data, cloud, and enterprise services that help Raleigh businesses connect transportation, inventory, warehousing, and supply chain operations.',
      items: logisticsServices('raleigh'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Logistics Software Development Company in Raleigh',
          description:
            'Warehouse and transportation workflows sit with one team, so a shipment record can stay complete from receiving through delivery.',
        },
        {
          title: 'Operations-First',
          description:
            'We walk the warehouse floor and work with dispatch before designing a screen, then test the designs with the people who will use them.',
        },
        {
          title: 'Visibility by Design',
          description:
            'Status and handling data are part of the data model, so alerts can surface while there is still time to act.',
        },
        {
          title: 'Integration-Ready',
          description:
            'Carrier and sensor feeds can be integrated directly instead of arriving as attachments someone has to merge.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five stages, each ending with a deliverable your operations and quality leads can review.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Operations',
          description:
            'We review your receiving and shipping routines, along with the records clients ask for. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'We review screens with warehouse and dispatch staff and define a plan for each data feed. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We deliver working software in each sprint and demo it to the people who will use it. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'We connect carrier and sensor feeds and test them with real shipments. Deliverable: an integrated, tested platform.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'We roll out by client or site, then continue work on a shared roadmap. Deliverable: live platform and support.',
        },
      ],
    },
    techStack: {
      title: 'Technology and Integrations',
      description:
        'Logistics software development in Raleigh often means working with the formats your partners already use. These are the standards, platforms, and integration patterns we build around.',
      tabs: [
        { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'maps and dashboards'] },
        { label: 'Backend', items: ['Node.js', 'Python', 'Java', 'Go', 'REST/GraphQL'] },
        {
          label: 'Logistics Integrations',
          items: ['EDI (X12, EDIFACT)', 'carrier APIs', 'IoT sensor feeds', 'tracking'],
        },
        {
          label: 'Platforms / ERP',
          items: ['SAP TM', 'Manhattan', 'visibility platforms such as project44', 'ERP connectors'],
        },
        {
          label: 'Data / Maps',
          items: ['PostgreSQL', 'PostGIS', 'time-series data', 'event streams'],
        },
        {
          label: 'Cloud / Security',
          items: ['AWS', 'Azure', 'GCP', 'audit logging', 'encryption'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What makes logistics software different from general software?',
          answer:
            'Logistics software relies on data from carriers and partners, often through EDI and APIs, and it has to match how warehouse and dispatch teams actually work. Products without those requirements fit general software development, while dealer and DMS software falls under automotive software development.',
        },
        {
          question: 'What can you build for a logistics company?',
          answer:
            'Transportation and warehouse management, lot and expiry tracking, fleet and route planning, shipment and sensor visibility, freight rating, and EDI, carrier, and ERP integrations.',
        },
        {
          question: 'Do you integrate with carriers, EDI, and our ERP?',
          answer:
            'Yes, through EDI (X12 and EDIFACT), carrier APIs, sensor and tracking feeds, and ERP connectors. What is possible depends on each provider\'s access terms, and we do not claim partner status we do not hold.',
        },
        {
          question: 'Do you guarantee efficiency gains or on-time delivery?',
          answer:
            'No. Outcomes depend on your operations and partners as well as the software. We build tools that can surface problems earlier and reduce manual steps, and we are clear about their limits.',
        },
        {
          question: 'Do we own the logistics software and the code?',
          answer:
            'Ownership of the platform, the source code we write, and your data is defined in your contract, while carrier, EDI, and third-party licenses remain with their providers.',
        },
        {
          question: 'Do you work with local logistics companies?',
          answer:
            'Yes. We work with 3PLs, carriers, warehouses and distributors, and specialty logistics providers across the Research Triangle. On-site sessions can be arranged.',
        },
        {
          question: 'Can you start with an MVP or take over an existing build?',
          answer:
            'Yes. We can start with discovery and an MVP, or audit your existing system and address its gaps before adding features.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about your operations and the records your clients expect. Design and sprint-based development with regular demos follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build Logistics Software That Fits in Raleigh',
      description:
        'Tell us how your operation runs, whether you are tracking lots in spreadsheets or outgrowing your WMS. We will scope the work around it.',
      ctaLabel: 'Talk to Us About Your Logistics Project',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Logistics Software Development in Nashville',
      badge: 'Logistics Software · Nashville',
      heading: 'Logistics Software Development in Nashville',
      description:
        'Multi-stop delivery depends on appointment windows, and many planning tools treat them as an afterthought. Syntecho offers custom logistics software development in Nashville for carriers and distributors that need route planning and proof of delivery in one system.',
      bullets: [
        'Route planning and dispatch built around your delivery windows',
        'A driver app for stop photos and signatures that sync back to dispatch',
        'ELD and EDI data connected to the systems you already use',
      ],
      ctaLabel: 'Talk to Us About Your Logistics Project',
      ctaMicrocopy: 'Logistics software · Integration-ready',
      trustStats,
      trustSummary:
        "As a Nashville logistics software development company, we work with fleets and warehouses serving markets across much of the country within a day's drive.",
    },
    trustLine:
      'Software can surface problems sooner and reduce manual steps. On-time performance still depends on traffic and dock schedules, so we do not promise percentages.',
    painPoints: {
      title: 'Where Logistics Software Falls Short',
      description:
        'Picture a regional carrier with 80 trucks running multi-stop routes to retail stores across the Southeast. Routes are built in a spreadsheet the night before. Hours-of-service data sits in the ELD system, while dispatch runs in another. Drivers text photos of signed delivery slips. When a store misses its receiving window, the chargeback arrives a month later, and no one can easily show what happened at the dock.',
      items: [
        {
          title: 'Does not fit operations.',
          description:
            'Planning tools optimize distance but ignore receiving windows and driver hours.',
        },
        {
          title: 'No carrier or EDI integration.',
          description:
            'ELD and dispatch data live in separate systems, so planners copy numbers between screens.',
        },
        {
          title: 'No real-time visibility.',
          description:
            'A late truck may become visible only when the store calls, rather than while there is still time to warn them.',
        },
        {
          title: 'Hard to change or scale.',
          description:
            'Each new retail account brings its own appointment rules and paperwork.',
        },
      ],
      footer:
        'The software should plan around delivery windows and driver hours from the start and keep proof of every stop in one place.',
    },
    services: {
      title: 'Logistics & Supply Chain Technology Services in Nashville',
      description:
        'Beyond logistics software development — the ERP, mobile, AI, data, cloud, and enterprise services that help Nashville businesses connect transportation, inventory, warehousing, and supply chain operations.',
      items: logisticsServices('nashville'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Logistics Software Development Company in Nashville',
          description:
            'Planning and the driver app are handled by one team, so dispatch plans and driver workflows stay aligned.',
        },
        {
          title: 'Operations-First',
          description:
            'Ride-alongs and planning sessions can be arranged before design, and the resulting screens can be tested during real shifts.',
        },
        {
          title: 'Visibility by Design',
          description:
            'Stop status and arrival estimates are part of the data model, so alerts can surface before a delivery window is missed.',
        },
        {
          title: 'Integration-Ready',
          description:
            'ELD and EDI feeds can be integrated where provider access supports it, reducing manual re-entry.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our logistics software development process in Nashville has five stages, each ending with a deliverable your operations team can review.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Operations',
          description:
            'We review how routes are planned today and where the data comes from. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'We review planner screens and the driver app with the people who will use them. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description: 'We deliver and demo new features in each sprint. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'We connect ELD and EDI feeds where access is available and test them against live routes. Deliverable: an integrated, tested platform.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'We start with a pilot on a few routes, then expand the rollout and continue development. Deliverable: live platform and support.',
        },
      ],
    },
    techStack: {
      title: 'Technology and Integrations',
      description: 'We choose tools that fit fleets in the field as well as planners in the office.',
      tabs: [
        {
          label: 'Frontend',
          items: ['React and TypeScript web apps', 'live maps', 'planner dashboards'],
        },
        { label: 'Backend', items: ['Node.js', 'Python', 'Go', 'Java', 'event-driven services'] },
        {
          label: 'Mobile',
          items: ['Driver apps in React Native', 'native iOS and Android', 'offline-capable'],
        },
        {
          label: 'Logistics Integrations',
          items: ['EDI 204, 214, and 210', 'ELD and telematics feeds', 'customer portals'],
        },
        {
          label: 'Data / Routing',
          items: ['PostgreSQL with PostGIS', 'route optimization engines', 'map APIs'],
        },
        {
          label: 'Cloud / Security',
          items: ['Cloud hosting on AWS, Azure, or GCP', 'encrypted data'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What makes logistics software different from general software?',
          answer:
            'Logistics software relies on external data such as customer EDI and ELD feeds, and it has to match how planners and drivers actually work. Software without those requirements fits general software development, while dealer and DMS projects fall under automotive software development.',
        },
        {
          question: 'What can you build for a logistics company?',
          answer:
            'Dispatch and transportation management, route planning, driver apps with proof of delivery, warehouse management, tracking portals for customers, and EDI and ERP integrations.',
        },
        {
          question: 'Can you connect to our ELD, customer EDI, and ERP?',
          answer:
            'Usually, yes. We work with common EDI transaction sets and ELD APIs and connect them to your ERP. Access depends on each provider\'s terms, and we do not claim partnerships we do not have.',
        },
        {
          question: 'Will the software guarantee on-time delivery or lower costs?',
          answer:
            'No. Results depend on traffic and dock schedules as much as on software. We can give planners better information earlier and reduce repetitive work.',
        },
        {
          question: 'Who owns the software and the code?',
          answer:
            'Ownership of the source code we write and your operational data is defined in your contract. Licenses for third-party services remain with those providers.',
        },
        {
          question: 'Do you work with local logistics companies?',
          answer:
            'Yes. We work with carriers, 3PLs, distribution centers, freight brokers, and fulfillment operations across Middle Tennessee. On-site sessions and ride-alongs can be arranged.',
        },
        {
          question: 'Can you start small or pick up an existing system?',
          answer:
            'Yes. Many projects start with one component, such as a driver app, before expanding the scope. We can also audit an existing system and stabilize it before adding features.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about how your routes are planned and where your data lives. Design and sprint-based development with regular demos follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build Logistics Software That Fits in Nashville',
      description:
        'Whether you are planning routes in spreadsheets or working around a TMS that ignores your delivery windows, our logistics software development services in Nashville start with how your fleet actually operates.',
      ctaLabel: 'Talk to Us About Your Logistics Project',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Logistics Software Development in West Palm Beach',
      badge: 'Logistics Software · West Palm Beach',
      heading: 'Logistics Software Development in West Palm Beach',
      description:
        'Export freight depends on cut-off times and paperwork that has to be correct before the vessel sails. Syntecho is a West Palm Beach logistics software development company that builds booking and warehouse tools for forwarders and shippers that still manage this work by email.',
      bullets: [
        'Booking and consolidation tools built around vessel schedules and cut-offs',
        'Warehouse receiving that links each package to the correct shipment',
        'Shipment status your overseas customers can check without making a phone call',
      ],
      ctaLabel: 'Talk to Us About Your Logistics Project',
      ctaMicrocopy: 'Logistics software · Integration-ready',
      trustStats,
      trustSummary:
        'We offer custom logistics software development in West Palm Beach for forwarders and warehouses whose workflows do not fit a domestic trucking TMS.',
    },
    trustLine:
      'Software can surface a missed cut-off earlier. Sailing schedules and customs processes remain outside our control, so we do not promise delivery dates.',
    painPoints: {
      title: 'Where Logistics Software Falls Short',
      description:
        'Picture a freight forwarder near the port that consolidates cargo for retailers and builders in the Caribbean. Goods arrive at its warehouse from dozens of U.S. suppliers. Staff match each delivery to a customer manually and plan containers in a spreadsheet. They then prepare export paperwork from the same data. Island customers ask for updates through messaging apps. When a carrier changes a sailing, someone may spend much of the day making calls.',
      items: [
        {
          title: 'Does not fit operations.',
          description:
            'Domestic TMS tools do not handle consolidation or vessel cut-offs well.',
        },
        {
          title: 'No carrier or EDI integration.',
          description: 'Supplier tracking numbers and carrier bookings remain in separate records.',
        },
        {
          title: 'No real-time visibility.',
          description:
            'A schedule change reaches customers only after someone updates them manually.',
        },
        {
          title: 'Hard to change or scale.',
          description:
            'Each new trade lane can bring different paperwork and another spreadsheet tab.',
        },
      ],
      footer:
        'The goal is one system that follows each shipment from the warehouse door to the destination port, with documents generated from the same data.',
    },
    services: {
      title: 'Logistics & Supply Chain Technology Services in West Palm Beach',
      description:
        'Beyond logistics software development — the ERP, mobile, AI, data, cloud, and enterprise services that help West Palm Beach businesses connect transportation, inventory, warehousing, and supply chain operations.',
      items: logisticsServices('west-palm-beach'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Logistics Software Development Company in West Palm Beach',
          description:
            'Warehouse receiving and booking workflows are handled together, so packages can be linked to the correct container as they arrive.',
        },
        {
          title: 'Operations-First',
          description:
            'We review receiving and booking workflows before designing the software.',
        },
        {
          title: 'Visibility by Design',
          description:
            'Status changes can be recorded once and shared across the relevant views, including customer tracking.',
        },
        {
          title: 'Integration-Ready',
          description:
            'Carrier booking and supplier tracking data can be integrated where provider access supports it, reducing manual re-entry.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description: 'The process has five stages, each ending with a deliverable your operations team can review.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Operations',
          description:
            'We review your trade lanes, paperwork, and the partners you exchange data with. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'Design & Architecture',
          description:
            'We review booking and warehouse screens with the staff who use them. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description: 'We deliver and demo new features in each sprint. Deliverable: working increments.',
        },
        {
          number: '04',
          title: 'Integrate & Test',
          description:
            'We connect carrier and supplier feeds where access is available and test them against live shipments. Deliverable: an integrated, tested platform.',
        },
        {
          number: '05',
          title: 'Launch & Support',
          description:
            'We start with a pilot on one lane, then expand the rollout and continue development. Deliverable: live platform and support.',
        },
      ],
    },
    techStack: {
      title: 'Technology and Integrations',
      description:
        'Logistics software development in West Palm Beach often means working with both U.S. and international data formats. These are the technologies and integration patterns we build around.',
      tabs: [
        { label: 'Frontend', items: ['React and TypeScript apps', 'customer tracking portals'] },
        { label: 'Backend', items: ['Node.js', 'Python', '.NET', 'document generation services'] },
        {
          label: 'Logistics Integrations',
          items: ['Ocean carrier booking APIs', 'EDI (X12, EDIFACT)', 'parcel tracking'],
        },
        { label: 'Platforms / ERP', items: ['Accounting and ERP connectors'] },
        {
          label: 'Data / Warehouse',
          items: ['PostgreSQL', 'barcode and label printing', 'event streams'],
        },
        {
          label: 'Cloud / Security',
          items: ['Hosting on AWS, Azure, or GCP', 'encryption'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'How is logistics software different from general business software?',
          answer:
            'Logistics software depends on data from carriers and suppliers, often through EDI and booking APIs, and it has to match how freight actually moves. Projects without those requirements fit general software development, while dealer and DMS software falls under automotive software development.',
        },
        {
          question: 'What can you build for a forwarder or logistics company?',
          answer:
            'Booking and consolidation tools, warehouse receiving, transportation management, customer tracking portals, document generation, and EDI and carrier integrations.',
        },
        {
          question: 'Can you connect to ocean carriers, EDI, and our accounting system?',
          answer:
            'Usually, yes, through carrier booking APIs and EDI, with connectors for accounting or ERP. Access depends on each provider\'s terms, and we do not claim partnerships we do not have.',
        },
        {
          question: 'Will the software guarantee faster shipping or lower costs?',
          answer:
            'No. Sailing schedules and customs processes sit outside the software. We build tools that can provide earlier warnings and reduce repeated data entry.',
        },
        {
          question: 'Who owns the software and the code?',
          answer:
            'Ownership of the source code we write and your shipment data is defined in your contract. Licenses for carrier and third-party services remain with those providers.',
        },
        {
          question: 'Do you work with local logistics companies?',
          answer:
            'Yes. Our office is in downtown West Palm Beach, and we work with forwarders, carriers, warehouses, and distributors across South Florida.',
        },
        {
          question: 'Can you start small or extend our current system?',
          answer:
            'Yes. A tracking portal or receiving tool can be the first component. We can also audit your current system and build alongside it.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about your trade lanes and where your shipment data comes from. Design and sprint-based development with regular demos follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build Logistics Software That Fits in West Palm Beach',
      description:
        'Tell us how your freight moves if you are still planning containers in a spreadsheet. We will scope the logistics software development services in West Palm Beach around that workflow.',
      ctaLabel: 'Talk to Us About Your Logistics Project',
    },
  }),
}
