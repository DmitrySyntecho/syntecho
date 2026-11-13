import type { MobileAppDevelopmentPageConfig } from '@/components/mobile-app/mobile-app-development-page'

const trustStats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: 'iOS + Android', label: 'Native & Cross-Platform' },
  { value: 'End-to-End', label: 'UX · App · Backend · APIs' },
  { value: 'Store Submission', label: 'App Store & Google Play' },
]

const caseStudy = {
  title: 'Review Mobile Product Delivery Across iOS, Android, and Backend Systems',
  description:
    'See how Syntecho approaches mobile product delivery across app UX, backend architecture, integrations, release planning, and long-term product support.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies MobileAppDevelopmentPageConfig['caseStudy']

function mobileServices(citySlug: string) {
  return [
    {
      title: 'Web Development',
      description:
        'Build responsive websites, customer portals, and web applications that connect seamlessly with mobile experiences.',
      href: `/web-development/${citySlug}`,
      icon: 'globe',
    },
    {
      title: 'AI Software Development',
      description:
        'Add intelligent assistants, personalization, predictive capabilities, and AI-powered automation to mobile products.',
      href: `/ai-software-development/${citySlug}`,
      icon: 'bot',
    },
    {
      title: 'Cloud Migration',
      description:
        'Move application backends, APIs, and business data to secure and scalable cloud infrastructure.',
      href: `/cloud-migration/${citySlug}`,
      icon: 'cloud',
    },
    {
      title: 'Data Analytics',
      description:
        'Analyze user behavior, engagement, transactions, and application performance to guide product improvements.',
      href: `/data-analytics/${citySlug}`,
      icon: 'bar-chart-3',
    },
    {
      title: 'Enterprise Software Development',
      description:
        'Connect mobile applications with organization-wide systems, workflows, integrations, and operational data.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: 'building-2',
    },
    {
      title: 'Software Consulting',
      description:
        'Define product requirements, application architecture, technology choices, and a practical mobile delivery roadmap.',
      href: `/software-consulting/${citySlug}`,
      icon: 'briefcase',
    },
  ] satisfies MobileAppDevelopmentPageConfig['services']['items']
}

function buildPage(config: MobileAppDevelopmentPageConfig): MobileAppDevelopmentPageConfig {
  return config
}

export const mobileAppDevelopmentCityPages = {
  orlando: buildPage({
    hero: {
      breadcrumbLabel: 'Mobile App Development in Orlando',
      badge: 'Mobile App Development · Orlando',
      heading: 'Mobile App Development Company in Orlando',
      description:
        'Shipping an app is the easy part. Building one that people open again next week is harder. Syntecho is a mobile app development agency in Orlando that designs and builds iOS and Android apps, native or cross-platform, along with the backend they rely on.',
      bullets: [
        'iOS and Android, native (Swift, Kotlin) or cross-platform (React Native, Flutter)',
        'Product design, app development, and backend work handled by the same team',
        'App Store and Google Play submission, with support after launch',
      ],
      ctaLabel: 'Talk to Us About Your App',
      ctaMicrocopy: 'iOS & Android · Store-ready',
      trustStats,
      trustSummary:
        'As a mobile development company in Orlando, we build around how people actually use their phones: often in a hurry and sometimes with a weak signal.',
    },
    trustLine:
      'We prepare every app for store review and handle the submission. Approval is determined by Apple and Google, so we do not promise it.',
    painPoints: {
      title: 'Where Template and Web-Only Apps Fall Short',
      description:
        "Picture a vacation rental company managing a few hundred homes near the attractions. Door codes go out by email and land in spam folders. The Wi-Fi password sits in a binder on the kitchen counter. Guests text maintenance requests to a manager's personal phone. The company's mobile web portal cannot send push alerts, and it may not load in areas where the cell signal drops.",
      items: [
        {
          title: 'No installed app.',
          description:
            'A mobile web page cannot send push alerts or work offline the way an installed app can.',
        },
        {
          title: 'Template limitations.',
          description:
            'No-code builders can become restrictive when you need custom logic or integrations.',
        },
        {
          title: 'Inconsistent across devices.',
          description:
            'An app may work on one phone and fail on older Android devices.',
        },
        {
          title: 'Store release becomes a blocker.',
          description:
            'Store guidelines and developer-account requirements can delay teams shipping their first app.',
        },
      ],
      footer:
        'A purpose-built app addresses those gaps: it is designed around real use, tested on real devices, and structured for continued development.',
    },
    services: {
      title: 'Mobile & Digital Product Services in Orlando',
      description:
        'Beyond mobile app development — the web, AI, cloud, data, enterprise, and consulting services that help Orlando businesses build connected and scalable digital products.',
      items: mobileServices('orlando'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Mobile App Development Company in Orlando',
          description:
            'Design, app development, and backend work sit with one team, so the product is developed as one system rather than as separate parts from different vendors.',
        },
        {
          title: 'Native or Cross-Platform by Fit',
          description:
            'We use Swift and Kotlin where device features or performance matter most, and React Native or Flutter where one codebase makes more sense.',
        },
        {
          title: 'Built for Real Use',
          description:
            'Offline modes and device features are considered from the start, then tested on real devices across OS versions.',
        },
        {
          title: 'Store-Ready',
          description:
            'We manage the release, while ownership of the code and developer-account arrangements are defined in your contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our mobile app development process in Orlando has five stages, with real-device testing throughout.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Scope',
          description:
            'We identify the users and the platforms they use. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'UX & Architecture',
          description:
            'We define flows and prototypes and decide between native and cross-platform development. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We deliver builds in each sprint and demo them on real devices. Deliverable: working builds.',
        },
        {
          number: '04',
          title: 'Test & Integrate',
          description:
            'We connect the backend and test the app across devices and OS versions. Deliverable: tested, integrated app.',
        },
        {
          number: '05',
          title: 'Release & Support',
          description:
            'We handle store submission, launch, and updates on a shared roadmap. Deliverable: live app and support.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Use',
      description:
        'As a mobile software development company in Orlando, we choose the stack for the product and keep it maintainable after launch.',
      tabs: [
        { label: 'iOS', items: ['Swift', 'SwiftUI', 'UIKit', 'Xcode'] },
        { label: 'Android', items: ['Kotlin', 'Jetpack Compose', 'Android SDK'] },
        { label: 'Cross-Platform', items: ['React Native', 'Flutter', 'Expo'] },
        {
          label: 'Backend / APIs',
          items: ['Node.js', 'Python', 'REST/GraphQL', 'authentication', 'push'],
        },
        {
          label: 'Cloud / Services',
          items: ['AWS', 'Firebase', 'analytics', 'crash reporting', 'CI/CD'],
        },
        {
          label: 'Quality / Security',
          items: ['Real-device testing', 'automated tests', 'encryption', 'store guideline reviews'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does a mobile app team actually build?',
          answer:
            'We design and build iOS and Android apps, native or cross-platform, along with the backend and APIs they depend on. We also handle store submission and ongoing updates. Software beyond mobile is covered under general software development.',
        },
        {
          question: 'Native or cross-platform: what should we build?',
          answer:
            'It depends on the app. Native Swift and Kotlin fit products that rely heavily on device features or require high performance. React Native or Flutter can make more sense when one codebase is the priority. We make that recommendation after discovery.',
        },
        {
          question: 'Do you build for both iOS and Android?',
          answer:
            'Yes. We can build two native apps or one cross-platform codebase that runs on both platforms.',
        },
        {
          question: 'Do you guarantee App Store or Google Play approval, or a number of downloads?',
          answer:
            'No. Approval is decided by Apple and Google under their guidelines. We build with those guidelines in mind and manage the submission, but we do not promise approval or download numbers.',
        },
        {
          question: 'Do we own the app, the code, and the store accounts?',
          answer:
            'Ownership of the code is defined in your contract. The app is published under your own App Store and Google Play accounts or transferred to them as agreed.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. We work with startups, hospitality and travel businesses, retailers, and SaaS companies across Central Florida. On-site workshops can be arranged.',
        },
        {
          question: 'Can you start with an MVP or take over an existing app?',
          answer:
            'Yes. We can start with discovery and an MVP, or audit an existing app, including no-code and web-only versions, and rebuild the parts that need it.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about your users and the platforms they use. Design and sprint-based development follow, with demos on real devices.',
        },
      ],
    },
    finalCta: {
      title: 'Build a Mobile App That Lasts in Orlando',
      description:
        'Tell us who your users are, whether you are starting with an idea or a web portal that needs a mobile app. We will scope the build around them.',
      ctaLabel: 'Talk to Us About Your App',
    },
  }),
  tampa: buildPage({
    hero: {
      breadcrumbLabel: 'Mobile App Development in Tampa',
      badge: 'Mobile App Development · Tampa',
      heading: 'Mobile App Development Company in Tampa',
      description:
        "Some of the most useful apps are never public-facing. They run on technicians' phones in driveways and attics, often with a weak signal. Syntecho builds iOS and Android apps for field teams and their customers, from the first sketch through store submission or private distribution.",
      bullets: [
        'Native iOS and Android or one cross-platform codebase, chosen for the product',
        'Offline job details and photos that sync when the connection returns',
        'Customer-facing apps for booking and status updates connected to the same backend',
      ],
      ctaLabel: 'Talk to Us About Your App',
      ctaMicrocopy: 'iOS & Android · Store-ready',
      trustStats,
      trustSummary:
        'We build apps for the people doing the work and for the customers waiting on them.',
    },
    trustLine:
      'As a mobile app development company in Tampa, we test on real devices in real conditions. Store approval still rests with Apple and Google, so we prepare for review rather than promise it.',
    painPoints: {
      title: 'Where Template and Web-Only Apps Fall Short',
      description:
        "Picture a home services company with 60 technicians covering pool and HVAC calls across the bay area. Dispatch runs through a web portal that technicians open in a mobile browser. In a garage or attic, it may time out, so job notes go into text messages and before-and-after photos stay in camera rolls. Customers call the office to ask when the technician will arrive. Payments are collected on paper and entered later.",
      items: [
        {
          title: 'No installed app.',
          description:
            'A browser page does not offer the same offline behavior or push-notification support as an installed app.',
        },
        {
          title: 'Template limitations.',
          description:
            'No-code tools can become restrictive when a field team needs custom scheduling rules or integrations.',
        },
        {
          title: 'Inconsistent across devices.',
          description:
            'Technicians carry a mix of phones, and the portal may behave differently across them.',
        },
        {
          title: 'Distribution becomes a blocker.',
          description:
            'Internal apps still need a distribution method, and teams can run into account and review requirements.',
        },
      ],
      footer:
        'For field apps, offline work and synchronization need to be planned from day one.',
    },
    services: {
      title: 'Mobile & Digital Product Services in Tampa',
      description:
        'Beyond mobile app development — the web, AI, cloud, data, enterprise, and consulting services that help Tampa businesses build connected and scalable digital products.',
      items: mobileServices('tampa'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Mobile Software Development Company in Tampa',
          description:
            'The app and the backend it syncs with are built by one team, so offline changes can synchronize when a phone reconnects.',
        },
        {
          title: 'Native or Cross-Platform by Fit',
          description:
            'We recommend native development when camera or GPS features are central, and cross-platform development when a single codebase is the better fit.',
        },
        {
          title: 'Built for Real Use',
          description:
            'We test across conditions relevant to the users, including weak signal and older phones.',
        },
        {
          title: 'Store-Ready',
          description:
            'We handle public store submission or private distribution, while ownership of the code and developer-account arrangements is defined in your contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'The process has five stages, each ending with a build or document you can review.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Scope',
          description:
            'Ride-alongs can be arranged, or we interview the people who will use the app. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'UX & Architecture',
          description:
            'We review clickable prototypes with users and make the platform choice. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We deliver installable builds in each sprint and test them on the devices the team uses. Deliverable: working builds.',
        },
        {
          number: '04',
          title: 'Test & Integrate',
          description:
            'We test synchronization, offline behavior, and integrations across devices. Deliverable: tested, integrated app.',
        },
        {
          number: '05',
          title: 'Release & Support',
          description:
            'We handle store submission or private distribution to your device fleet, then ongoing updates. Deliverable: live app and support.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Use',
      description:
        'The stack depends on the devices your users carry and how much the app needs from the hardware.',
      tabs: [
        {
          label: 'iOS',
          items: ['Swift and SwiftUI', 'Core Location', 'camera and background tasks'],
        },
        {
          label: 'Android',
          items: ['Kotlin and Jetpack Compose', 'support for rugged and managed devices'],
        },
        { label: 'Cross-Platform', items: ['React Native', 'Flutter', 'Expo for shared codebases'] },
        {
          label: 'Data / Sync',
          items: ['Offline-first storage', 'background sync', 'conflict handling'],
        },
        {
          label: 'Backend / Cloud',
          items: ['Node.js or Python APIs', 'push services', 'Firebase', 'AWS'],
        },
        {
          label: 'Quality / Security',
          items: ['Device testing', 'automated tests', 'crash reporting', 'encryption'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What is involved in building a mobile app?',
          answer:
            'We cover product design, iOS and Android app development, and the backend the app connects to, followed by store submission or private distribution and ongoing updates. Software beyond mobile falls under general software development.',
        },
        {
          question: 'Should we go native or cross-platform?',
          answer:
            'Native development fits apps that rely heavily on the camera or other hardware. Cross-platform development can make more sense when one shared codebase is the priority. We make that recommendation after reviewing the users and required features.',
        },
        {
          question: 'Can an app work without a signal?',
          answer:
            'Yes, when the app is designed for it. We use offline-first patterns where needed so users can keep working and the app can synchronize when the connection returns.',
        },
        {
          question: 'Do you guarantee App Store or Google Play approval?',
          answer:
            'No. Apple and Google make approval decisions under their own guidelines. We build with those guidelines in mind and manage the submission. For internal apps, private distribution can be used instead.',
        },
        {
          question: 'Who owns the app and the store accounts?',
          answer:
            'Ownership of the code is defined in your contract. The app is published under your developer accounts or transferred to them as agreed.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. We work with service businesses and startups across Tampa Bay. On-site sessions and ride-alongs can be arranged.',
        },
        {
          question: 'Can you rebuild an app another team started?',
          answer:
            'Yes. We review the existing code first, then decide with you whether to extend it or rebuild the parts that are limiting it.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about who uses the app and where they use it. Prototypes and sprint-based development follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build a Mobile App That Lasts in Tampa',
      description:
        'Tell us who will use the app and where they will use it. We will scope the build around those conditions.',
      ctaLabel: 'Talk to Us About Your App',
    },
  }),
  raleigh: buildPage({
    hero: {
      breadcrumbLabel: 'Mobile App Development in Raleigh',
      badge: 'Mobile App Development · Raleigh',
      heading: 'Mobile App Development Company in Raleigh',
      description:
        "Your web product works. Now customers want a mobile version, with sign-in that matches their company's requirements and notifications that arrive when needed. Syntecho is a mobile app development agency in Raleigh that builds iOS and Android companion apps for existing products while reusing what already works.",
      bullets: [
        'Native or cross-platform apps that reuse existing product logic where it makes sense',
        'Existing APIs adapted for mobile use, from sign-in to push notifications',
        'Store submission and enterprise distribution handled with your team',
      ],
      ctaLabel: 'Talk to Us About Your App',
      ctaMicrocopy: 'iOS & Android · Store-ready',
      trustStats,
      trustSummary:
        'As a mobile software development company in Raleigh, we work alongside your engineering team.',
    },
    trustLine:
      'We prepare each release for store review and manage the submission. Approval is determined by Apple and Google, so we do not promise it.',
    painPoints: {
      title: 'Where Template and Web-Only Apps Fall Short',
      description:
        'Picture a 30-person SaaS company whose platform lets research labs book shared instruments. Scientists keep asking for a mobile app so they can reserve a slot from the bench and get notified when a machine becomes available. The web app is solid, but its API was built around browser sessions. Two enterprise customers require single sign-on on every device. An earlier no-code prototype could not handle either requirement.',
      items: [
        {
          title: 'No installed app.',
          description:
            'A mobile browser tab cannot provide the same push-notification experience when a booked resource becomes available.',
        },
        {
          title: 'Template limitations.',
          description:
            'No-code builders can become restrictive when enterprise sign-in or custom business rules are required.',
        },
        {
          title: 'Inconsistent across devices.',
          description:
            'Lab and office phones span several OS versions, and untested builds may fail on some of them.',
        },
        {
          title: 'Distribution becomes a blocker.',
          description:
            'Enterprise customers may require managed distribution rather than a public store listing.',
        },
      ],
      footer:
        'When adding mobile to an existing product, the current API should be reviewed first to determine what can be reused before considering backend changes.',
    },
    services: {
      title: 'Mobile & Digital Product Services in Raleigh',
      description:
        'Beyond mobile app development — the web, AI, cloud, data, enterprise, and consulting services that help Raleigh businesses build connected and scalable digital products.',
      items: mobileServices('raleigh'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Mobile App Development Company in Raleigh',
          description:
            'Our mobile and API engineers work as one team so app and backend changes can be coordinated.',
        },
        {
          title: 'Native or Cross-Platform by Fit',
          description:
            'React Native can align well with an existing React environment. Native development can make more sense when the app depends heavily on device hardware.',
        },
        {
          title: 'Built for Real Use',
          description:
            'Accessibility and enterprise sign-in are considered from the start, then tested on the devices your customers use.',
        },
        {
          title: 'Store-Ready',
          description:
            'We handle store submission and distribution, while ownership of the code and developer-account arrangements is defined in your contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our Raleigh mobile development process has five stages and is designed to work alongside your existing team.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Scope',
          description:
            'We review your API and the mobile use cases customers ask for. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'UX & Architecture',
          description:
            'We adapt web workflows for mobile and define the platform and API plan. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We deliver test builds through TestFlight and internal testing tracks during the sprint process. Deliverable: working builds.',
        },
        {
          number: '04',
          title: 'Test & Integrate',
          description:
            'We test sign-in and push notifications against your staging environment on real devices. Deliverable: tested, integrated app.',
        },
        {
          number: '05',
          title: 'Release & Support',
          description:
            'We handle store submission or enterprise distribution, then continue updates on a shared roadmap. Deliverable: live app and support.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Use',
      description:
        'We fit into the stack your engineers already maintain.',
      tabs: [
        { label: 'iOS', items: ['Swift', 'SwiftUI', 'Xcode', 'TestFlight'] },
        { label: 'Android', items: ['Kotlin', 'Jetpack Compose', 'Google Play internal testing'] },
        { label: 'Cross-Platform', items: ['React Native with shared TypeScript', 'Flutter'] },
        {
          label: 'Auth / Identity',
          items: ['OAuth 2.0', 'OpenID Connect', 'SSO with Okta or Microsoft Entra'],
        },
        {
          label: 'Backend / Cloud',
          items: ['REST or GraphQL', 'push notification services', 'Firebase', 'AWS'],
        },
        {
          label: 'Quality / Distribution',
          items: ['Accessibility audits', 'automated tests', 'crash reporting', 'MDM-ready builds'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'Can you build a mobile app for a product we already run on the web?',
          answer:
            'Yes. We can design the mobile experience around your existing product and adapt its API for mobile use. Store submission or managed distribution is part of the work. Broader software work falls under general software development.',
        },
        {
          question: 'Native or cross-platform for a SaaS companion app?',
          answer:
            'If your team works in React, React Native can align with its existing skills and architecture. Native Swift and Kotlin can make more sense when the app depends heavily on device hardware or demanding performance.',
        },
        {
          question: 'Can the app use our customers\' single sign-on?',
          answer:
            'Yes. We support OAuth 2.0 and OpenID Connect, including identity providers such as Okta and Microsoft Entra, subject to each customer\'s configuration.',
        },
        {
          question: 'Do you guarantee App Store or Google Play approval?',
          answer:
            'No. Apple and Google make approval decisions under their own guidelines. We build with those guidelines in mind and handle submission. Enterprise apps can also use managed distribution.',
        },
        {
          question: 'Who owns the code and the developer accounts?',
          answer:
            'Ownership of the code is defined in your contract. The app is published under your accounts or transferred to them as agreed, while third-party licenses remain with their providers.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. We work with SaaS companies and life sciences firms across the Research Triangle. On-site sessions can be arranged.',
        },
        {
          question: 'Can you work alongside our in-house engineers?',
          answer:
            'Yes. We can work alongside your web team for mobile, share repositories, and review code together.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call and a review of your current API. Mobile design and sprint-based development follow, with installable builds provided during the development process.',
        },
      ],
    },
    finalCta: {
      title: 'Build a Mobile App That Lasts in Raleigh',
      description:
        'Tell us where you are, whether you are starting fresh or adding mobile to a product customers already use. We will scope the app around those users and the existing product.',
      ctaLabel: 'Talk to Us About Your App',
    },
  }),
  nashville: buildPage({
    hero: {
      breadcrumbLabel: 'Mobile App Development in Nashville',
      badge: 'Mobile App Development · Nashville',
      heading: 'Mobile App Development Company in Nashville',
      description:
        'Some apps see light use most of the month and then a rush of traffic in the first minutes of a sale. Syntecho builds iOS and Android apps designed around those peak periods, with the backend and store submission handled by the same team.',
      bullets: [
        'Native or cross-platform apps planned around expected peak usage',
        'Push notifications and member features designed for targeted updates',
        'In-app purchases and payments configured around each store\'s rules',
      ],
      ctaLabel: 'Talk to Us About Your App',
      ctaMicrocopy: 'iOS & Android · Store-ready',
      trustStats,
      trustSummary:
        'As a mobile app development company in Nashville, we plan around expected peaks in audience activity.',
    },
    trustLine:
      'We build with store guidelines in mind and manage the submission. Approval is determined by Apple and Google, so we do not promise it.',
    painPoints: {
      title: 'Where Template and Web-Only Apps Fall Short',
      description:
        "Picture an entertainment company that runs paid fan memberships for several touring artists. Members receive presale codes and exclusive video through a mobile website. When a presale opens, traffic spikes and the site slows down. Reminder emails may arrive after the best seats are gone. A no-code app tried the previous year could not handle in-app purchases under the stores' requirements.",
      items: [
        {
          title: 'No installed app.',
          description:
            'A mobile website does not offer the same push-notification experience as an installed app.',
        },
        {
          title: 'Template limitations.',
          description:
            'No-code tools can become restrictive around gated content and store payment rules.',
        },
        {
          title: 'Peak-load risk.',
          description:
            'An app that works during small tests may still run into issues when many users open it at once.',
        },
        {
          title: 'Store submission becomes a blocker.',
          description:
            'Digital purchases inside an app have store-specific rules that first-time teams may not expect.',
        },
      ],
      footer:
        'Planning for peak load and store payment rules from the start reduces the risk of avoidable rework after launch.',
    },
    services: {
      title: 'Mobile & Digital Product Services in Nashville',
      description:
        'Beyond mobile app development — the web, AI, cloud, data, enterprise, and consulting services that help Nashville businesses build connected and scalable digital products.',
      items: mobileServices('nashville'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Mobile Development Company in Nashville',
          description:
            'App and backend engineers plan capacity together around the traffic the product is expected to generate.',
        },
        {
          title: 'Native or Cross-Platform by Fit',
          description:
            'Native development can make sense for media-heavy apps, while React Native or Flutter can fit member and content apps when a shared codebase is the priority.',
        },
        {
          title: 'Built for Real Use',
          description:
            'We load-test the backend before launch and test the app across devices relevant to the target audience.',
        },
        {
          title: 'Store-Ready',
          description:
            'We handle store submission and in-app purchase setup, while ownership of the code and developer-account arrangements is defined in your contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our Nashville mobile app development process includes peak-load planning and testing as part of the delivery process.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Scope',
          description:
            'We review the audience and expected peak-usage periods. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'UX & Architecture',
          description:
            'We define member flows and a capacity plan for expected peak periods. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We deliver installable test builds during the sprint process. Deliverable: working builds.',
        },
        {
          number: '04',
          title: 'Test & Integrate',
          description:
            'We perform load and device testing before submission or distribution. Deliverable: tested, integrated app.',
        },
        {
          number: '05',
          title: 'Release & Support',
          description:
            'We handle store submission, then continue updates around the agreed roadmap and calendar. Deliverable: live app and support.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Use',
      description:
        'We choose tools with expected usage patterns and peak periods in mind.',
      tabs: [
        { label: 'iOS', items: ['Swift', 'SwiftUI', 'AVFoundation for media'] },
        { label: 'Android', items: ['Kotlin', 'Jetpack Compose', 'ExoPlayer for media'] },
        { label: 'Cross-Platform', items: ['React Native', 'Flutter', 'Expo'] },
        {
          label: 'Payments',
          items: ['StoreKit', 'Google Play Billing', 'Stripe for physical goods'],
        },
        {
          label: 'Backend / Cloud',
          items: ['Autoscaling APIs on AWS', 'push services', 'Firebase', 'CDN for media'],
        },
        {
          label: 'Quality / Security',
          items: ['Load testing', 'crash reporting', 'automated tests', 'encryption'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What does building a mobile app involve?',
          answer:
            'We design and build the iOS and Android app and its backend, then handle store submission and ongoing updates. Projects beyond mobile fall under general software development.',
        },
        {
          question: 'Native or cross-platform for a member or content app?',
          answer:
            'React Native or Flutter can fit member and content apps when a shared codebase is the priority. Native Swift and Kotlin can make more sense when media playback or device features are central. We make that recommendation after discovery.',
        },
        {
          question: 'Can the app handle a sudden traffic spike?',
          answer:
            'We design and load-test around expected peak scenarios. The backend can use autoscaling architecture where appropriate, but no system is immune to every surge, so capacity planning is based on the expected usage profile.',
        },
        {
          question: 'Do you guarantee App Store or Google Play approval?',
          answer:
            'No. Apple and Google make approval decisions under their own guidelines. We build with those guidelines in mind, including the rules for in-app purchases of digital goods, and manage the submission.',
        },
        {
          question: 'Who owns the app and the developer accounts?',
          answer:
            'Ownership of the code is defined in your contract. The app is published under your accounts or transferred to them as agreed.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. We work with entertainment and media companies and healthcare organizations across Middle Tennessee. On-site sessions can be arranged.',
        },
        {
          question: 'Can you take over an existing app?',
          answer:
            'Yes. We audit the current app and backend, address stability issues, and then continue development or rebuild where it makes sense.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about your audience and expected peak-usage periods. Design and sprint-based development follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build a Mobile App That Lasts in Nashville',
      description:
        'Tell us about your audience, whether you are starting from a website or replacing an app that struggles during busy periods. We will scope the build around the expected usage pattern.',
      ctaLabel: 'Talk to Us About Your App',
    },
  }),
  'west-palm-beach': buildPage({
    hero: {
      breadcrumbLabel: 'Mobile App Development in West Palm Beach',
      badge: 'Mobile App Development · West Palm Beach',
      heading: 'Mobile App Development Company in West Palm Beach',
      description:
        'When clients expect discretion, a shared link or open web page may not be enough. Syntecho is a mobile software development company in West Palm Beach that builds private iOS and Android apps for firms whose clients need controlled access to listings or documents.',
      bullets: [
        'Native or cross-platform apps with sign-in and role-based access',
        'Private content available to invited clients rather than posted publicly',
        'Store submission or invite-only distribution, depending on the audience',
      ],
      ctaLabel: 'Talk to Us About Your App',
      ctaMicrocopy: 'iOS & Android · Store-ready',
      trustStats,
      trustSummary:
        'As a mobile app development agency in West Palm Beach, we build for private client audiences as well as broader user bases.',
    },
    trustLine:
      'We build with store guidelines in mind and handle submission. Final approval rests with Apple and Google, so we do not promise it.',
    painPoints: {
      title: 'Where Template and Web-Only Apps Fall Short',
      description:
        "Picture a real estate brokerage that sells high-end homes, many of them never listed publicly. Agents send off-market details to buyers as PDF attachments that can be forwarded. Showing feedback lives in each agent's text messages. Buyers who split the year between West Palm Beach and New York ask for one place to see their shortlist. The brokerage tried a template app, but it could not provide the access controls needed for private listings.",
      items: [
        {
          title: 'No controlled access.',
          description:
            'A web page or PDF cannot reliably restrict who sees a private listing after it is shared.',
        },
        {
          title: 'Template limitations.',
          description:
            'Template apps may not support invite-only access or an MLS data feed where access is available.',
        },
        {
          title: 'Device coverage matters.',
          description:
            'Clients may use newer phones while some agents carry older ones, so the app needs to be tested across supported devices.',
        },
        {
          title: 'Distribution becomes a decision.',
          description:
            'An app for a limited group of invited clients may not need a public store listing.',
        },
      ],
      footer:
        'A purpose-built app can give each client the appropriate view while keeping private information behind controlled access.',
    },
    services: {
      title: 'Mobile & Digital Product Services in West Palm Beach',
      description:
        'Beyond mobile app development — the web, AI, cloud, data, enterprise, and consulting services that help West Palm Beach businesses build connected and scalable digital products.',
      items: mobileServices('west-palm-beach'),
    },
    differentiators: {
      title: 'Why Build With Syntecho',
      items: [
        {
          title: 'A Mobile App Development Company in West Palm Beach',
          description:
            'The app and its access rules are designed together so permissions can stay consistent between the mobile app and backend.',
        },
        {
          title: 'Native or Cross-Platform by Fit',
          description:
            'Native development can make sense when biometric sign-in or media quality is central, while a shared codebase can fit products that need both iOS and Android from one codebase.',
        },
        {
          title: 'Built for Real Use',
          description:
            'We test across devices relevant to clients and agents, including older supported models.',
        },
        {
          title: 'Store-Ready',
          description:
            'We handle store submission or private distribution, while ownership of the code and developer-account arrangements is defined in your contract.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      description:
        'Our West Palm Beach mobile development process has five stages with review points throughout.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Scope',
          description:
            'We define the audience and what each user type should be able to access. Deliverable: scope and requirements.',
        },
        {
          number: '02',
          title: 'UX & Architecture',
          description:
            'We review screens and the access model with your team. Deliverable: designs and architecture.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'We provide installable test builds during the sprint process. Deliverable: working builds.',
        },
        {
          number: '04',
          title: 'Test & Integrate',
          description:
            'We test data feeds and permissions on real devices. Deliverable: tested, integrated app.',
        },
        {
          number: '05',
          title: 'Release & Support',
          description:
            'We handle public store submission or invite-only distribution, then ongoing updates. Deliverable: live app and support.',
        },
      ],
    },
    techStack: {
      title: 'Technologies We Use',
      description:
        'We choose tools around access control, data protection, and maintainability.',
      tabs: [
        { label: 'iOS', items: ['Swift', 'SwiftUI', 'Face ID and Keychain'] },
        { label: 'Android', items: ['Kotlin', 'Jetpack Compose', 'BiometricPrompt'] },
        { label: 'Cross-Platform', items: ['React Native', 'Flutter', 'Expo'] },
        {
          label: 'Access / Identity',
          items: ['Role-based permissions', 'invite links', 'token-based sign-in'],
        },
        {
          label: 'Backend / Cloud',
          items: ['REST or GraphQL APIs', 'CRM data feeds', 'MLS feeds where access is available', 'AWS', 'Firebase'],
        },
        {
          label: 'Quality / Security',
          items: ['Encryption at rest and in transit', 'crash reporting', 'automated tests'],
        },
      ],
    },
    caseStudy,
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'What goes into building a client-facing mobile app?',
          answer:
            'We cover design, iOS and Android app development, and the backend that controls access. Store submission or private distribution follows, along with ongoing updates. Projects beyond mobile fall under general software development.',
        },
        {
          question: 'Native or cross-platform for a private client app?',
          answer:
            'Cross-platform development can fit private client apps when a shared codebase is the priority. Native development can make more sense when biometric sign-in or media quality is central to the experience. We make that recommendation after discovery.',
        },
        {
          question: 'Can the app be invite-only instead of public?',
          answer:
            'Yes. Depending on the audience and available distribution options, the app can use unlisted or managed distribution instead of a public listing.',
        },
        {
          question: 'Do you guarantee App Store or Google Play approval?',
          answer:
            'No. Apple and Google make approval decisions under their own guidelines. We prepare the app for review and manage the submission.',
        },
        {
          question: 'Who owns the app and the developer accounts?',
          answer:
            'Ownership of the code is defined in your contract. The app is published under your accounts or transferred to them as agreed.',
        },
        {
          question: 'Do you work with local companies?',
          answer:
            'Yes. Our office is in downtown West Palm Beach, and we work with real estate and wealth management firms across South Florida.',
        },
        {
          question: 'Can you take over an app another developer built?',
          answer:
            'Yes. We review the code and access controls first, then extend the app or rebuild the parts that need it.',
        },
        {
          question: 'How do we start?',
          answer:
            'We start with a discovery call about your clients and what they need to access on their phones. Design and sprint-based development follow.',
        },
      ],
    },
    finalCta: {
      title: 'Build a Mobile App That Lasts in West Palm Beach',
      description:
        'Tell us about your clients, what they need to access, and how that information should be distributed. We will scope the app around those requirements.',
      ctaLabel: 'Talk to Us About Your App',
    },
  }),
}
