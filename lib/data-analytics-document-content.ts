import {
  Bot,
  Briefcase,
  Building,
  Building2,
  Cloud,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers3,
  Shield,
  Smartphone,
  Truck,
  Users,
} from 'lucide-react'
import type { DataAnalyticsPageConfig } from '@/components/data-analytics/data-analytics-page'
import type { CityHubServiceCard } from '@/components/city/city-hub-services'

const commonTrustStats = [
  { value: '50+ Analytics Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'BI · Dashboards · Pipelines · Reporting', valueClassName: 'text-base md:text-lg' },
  { value: 'Data Warehouse / Lakehouse', valueClassName: 'text-base md:text-lg' },
  { value: 'Senior Data Engineers with Analytics Experience', valueClassName: 'text-base md:text-lg' },
]

const commonTechStack = {
  title: 'Technologies and Platforms We Use for Data Analytics',
  tabs: [
    { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
    { label: 'Pipelines / ELT', items: ['dbt', 'Airflow', 'Fivetran', 'Spark', 'Kafka'] },
    { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
    { label: 'Languages', items: ['SQL', 'Python', 'R'] },
    { label: 'Cloud', items: ['AWS', 'Azure', 'GCP'] },
    { label: 'Quality / Ops', items: ['Data quality', 'testing', 'monitoring', 'observability'] },
  ],
}

function cityAnalyticsServices(citySlug: string, cityName: string): CityHubServiceCard[] {
  return [
    { title: 'AI Software Development', description: 'Turn your data into predictions, automation, and intelligent products.', href: `/ai-software-development/${citySlug}`, icon: Bot },
    { title: 'Data Analytics Consulting', description: 'Data strategy, governance, and analytics roadmap advisory.', href: `/data-analytics-consulting/${citySlug}`, icon: Briefcase },
    { title: 'Cloud Migration', description: 'Modern cloud data platforms, warehouses, and pipelines.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
    { title: 'Enterprise Software Development', description: 'Integrate analytics into large-scale systems and operations.', href: `/enterprise-software-development/${citySlug}`, icon: Building2 },
    { title: 'SaaS & Product Engineering', description: 'Embed dashboards and analytics into your product.', href: `/saas-development/${citySlug}`, icon: Layers3 },
    { title: 'IT Consulting', description: `Technology strategy and architecture for ${cityName.toLowerCase()} data-driven operations.`, href: `/it-consulting/${citySlug}`, icon: Briefcase },
  ]
}

export const dataAnalyticsMainFaqs = [
  {
    question: 'What does a data analytics services company do compared with a consulting firm?',
    answer:
      'A data analytics services company designs, builds, and operates the analytics environment, including data pipelines, a warehouse or lakehouse, BI, dashboards, and reporting. Consulting engagements typically focus on strategy, assessments, measurement frameworks, and roadmaps. This service is intended for organizations that need the analytics stack implemented and supported.',
  },
  {
    question: 'Do you build dashboards and BI?',
    answer:
      'Yes. We build BI solutions and dashboards in Power BI, Tableau, Looker, and Metabase. They are developed on modeled, validated data and designed around the business questions, workflows, and KPIs that matter to each team.',
  },
  {
    question: 'Do you provide data engineering, pipeline, and warehouse services?',
    answer:
      'Yes. We build ingestion workflows, ETL or ELT pipelines, orchestration, and warehouse or lakehouse environments using platforms such as Snowflake, BigQuery, Redshift, and Databricks. Tools may include dbt, Airflow, Fivetran, and Spark, depending on the existing stack and project requirements.',
  },
  {
    question: 'Can you improve fragmented or unreliable data?',
    answer:
      'Yes. We connect fragmented data sources, implement validation and testing, and rebuild unreliable pipelines and models. The goal is to create consistent metrics and dependable refresh processes before dashboards and reporting are expanded.',
  },
  {
    question: 'Do you provide advanced or predictive analytics?',
    answer:
      'Yes. We build forecasting and statistical analytics for use cases such as demand planning, churn analysis, and segmentation. When a machine-learning model is the core product rather than one component of an analytics environment, it is scoped as a separate AI or machine-learning development engagement.',
  },
  {
    question: 'Which tools and technologies do you use?',
    answer:
      'Our stack may include Snowflake, BigQuery, Redshift, and Databricks for data platforms; dbt, Airflow, Fivetran, Spark, and Kafka for pipelines; and Power BI, Tableau, Looker, and Metabase for BI. We also use SQL, Python, and R across AWS, Azure, and GCP, while adapting the architecture to the organization’s existing environment and requirements.',
  },
  {
    question: 'Do you support the analytics environment after launch?',
    answer:
      'Yes. We can monitor pipelines, maintain data quality controls, and support the analytics environment after launch. Ongoing operation and support can be provided, or the system can be transferred to an internal team with documentation and a structured handoff.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free data scoping consultation. Tell us about your data sources, current reporting environment, and the questions your teams need to answer. Our senior data engineers will define the scope, data plan, and recommended stack before you commit, and we will respond within one business day.',
  },
]

export const dataAnalyticsMainPageConfig: DataAnalyticsPageConfig = {
  hero: {
    breadcrumbLabel: 'Data Analytics Services',
    badge: 'Data Analytics Services',
    heading: 'Data Analytics Services for Actionable Business Intelligence in United States',
    description:
      'Analytics projects often stall because of fragmented data, unreliable pipelines, and reporting that business teams cannot consistently trust. Syntecho is a data analytics services company that builds and operates the full analytics stack, including data engineering, warehouses and lakehouses, BI, dashboards, and reporting.',
    bullets: [
      'BI, dashboards, and reporting designed for real business decisions',
      'Data engineering, pipelines, and warehouse/lakehouse',
      'Advanced and predictive analytics built on reliable data',
    ],
    ctaLabel: 'Talk to Our Data Team',
    ctaMicrocopy: 'Senior data engineers  ·  Data you can trust  ·  Free data scoping consultation',
    trustStats: commonTrustStats,
  },
  trustLine:
    'Analytics is only as good as the data under it, so we fix the pipeline and the warehouse, not just the chart on top.',
  painPoints: {
    title: 'Why Analytics Projects Stall',
    description:
      'Analytics projects often break down below the dashboard layer because of fragmented data, unreliable pipelines, and inconsistent metrics.',
    items: [
      { title: 'Fragmented data.', description: 'Data stored across disconnected systems and spreadsheets makes reporting slow and difficult to standardize.' },
      { title: 'Unreliable pipelines.', description: 'Pipeline failures and delayed refreshes can leave dashboards incomplete or outdated.' },
      { title: 'Inconsistent dashboards.', description: 'When metrics do not reconcile, teams often return to separate spreadsheets and manual checks.' },
      { title: 'Reporting without decision context.', description: 'Reports may contain data without addressing the questions business teams need to answer.' },
    ],
    footer:
      'Each issue requires coordinated data engineering and analytics work, including clean data, reliable pipelines, consistent metrics, and decision-ready reporting.',
  },
  services: {
    title: 'Our Data Analytics Services',
    description: 'From data strategy to AI — the engineering, cloud, and intelligence behind better decisions.',
    items: [
      { title: 'AI Software Development', description: 'Turn your data into predictions, automation, and intelligent products.', href: '/ai-software-development', icon: Bot },
      { title: 'Data Analytics Consulting', description: 'Data strategy, governance, and analytics roadmap advisory.', href: '/data-analytics-consulting', icon: Briefcase },
      { title: 'Cloud Migration', description: 'Modern cloud data platforms, warehouses, and pipelines.', href: '/cloud-migration', icon: Cloud },
      { title: 'Enterprise Software Development', description: 'Integrate analytics into large-scale systems and operations.', href: '/enterprise-software-development', icon: Building2 },
      { title: 'SaaS & Product Engineering', description: 'Embed dashboards and analytics into your product.', href: '/saas-development', icon: Layers3 },
      { title: 'IT Consulting', description: 'Technology strategy and architecture for data-driven operations.', href: '/it-consulting', icon: Briefcase },
    ],
  },
  differentiators: {
    title: 'Why Companies Choose Our Data Analytics Services',
    items: [
      { title: 'End-to-End Delivery', description: 'We build the data engineering, warehouse or lakehouse, and BI layers as one coordinated analytics environment.' },
      { title: 'Data You Can Trust', description: 'Clean pipelines, quality checks, and numbers that reconcile.' },
      { title: 'Reliable Pipelines', description: 'Orchestrated and monitored to support reliable, timely data refreshes.' },
      { title: 'Decision-Ready Reporting', description: 'Reporting designed around the questions and decisions business teams need to address.' },
    ],
  },
  process: {
    title: 'How We Deliver',
    steps: [
      { number: '01', title: 'Discovery & Data Audit', description: 'We review data sources, reporting needs, business questions, and the current analytics environment. Deliverable: a defined project scope and data plan.' },
      { number: '02', title: 'Architecture & Modeling', description: 'We design the warehouse or lakehouse architecture and the supporting data model. Deliverable: solution architecture and a documented data model.' },
      { number: '03', title: 'Build Pipelines & Warehouse', description: 'We build data ingestion, ETL or ELT workflows, and the warehouse or lakehouse environment. Deliverable: tested, working data pipelines.' },
      { number: '04', title: 'BI, Dashboards & Reporting', description: 'We build dashboards and reporting on validated, modeled data. Deliverable: production-ready dashboards and reports.' },
      { number: '05', title: 'Run, Monitor & Support', description: 'We monitor pipelines, maintain data quality controls, and provide ongoing support. Deliverable: an operational analytics environment with a support plan or SLA.' },
    ],
  },
  techStack: commonTechStack,
  caseStudy: {
    title: 'Review Analytics Delivery and BI Platform Work',
    description:
      'See how Syntecho supports organizations with data engineering, trustworthy reporting, warehouse architecture, and long-term analytics ownership.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Data Analytics Services',
    items: dataAnalyticsMainFaqs,
  },
  finalCta: {
    title: 'Build Analytics on Reliable, Decision-Ready Data.',
    description:
      'Tell us about your data sources and reporting needs. Our senior data engineers will define the scope for reliable pipelines, a structured warehouse or lakehouse, and dashboards designed around business decisions.',
    ctaLabel: 'Talk to Our Data Team',
  },
}

export const dataAnalyticsChicagoFaqs = [
  {
    question: 'What does a data analytics services company in Chicago do compared with a consulting firm?',
    answer:
      'A data analytics services company designs, builds, and operates the analytics environment, including data pipelines, a warehouse or lakehouse, BI, dashboards, and reporting. Consulting engagements typically focus on strategy, assessments, measurement frameworks, and roadmaps. This service is intended for Chicago organizations that need the analytics stack implemented and supported.',
  },
  {
    question: 'Do you build dashboards and BI?',
    answer:
      'Yes. We build BI solutions and dashboards in Power BI, Tableau, Looker, and Metabase. They are developed on modeled, validated data and designed around the business questions, workflows, and KPIs that matter to each team.',
  },
  {
    question: 'Do you provide data engineering, pipeline, and warehouse services?',
    answer:
      'Yes. We build ingestion workflows, ETL or ELT pipelines, orchestration, and warehouse or lakehouse environments using platforms such as Snowflake, BigQuery, Redshift, and Databricks. Tools may include dbt, Airflow, Fivetran, and Spark, depending on the existing stack and project requirements.',
  },
  {
    question: 'Can you improve fragmented or unreliable data?',
    answer:
      'Yes. We connect fragmented data sources, implement validation and testing, and rebuild unreliable pipelines and models. The goal is to create consistent metrics and dependable refresh processes before dashboards and reporting are expanded.',
  },
  {
    question: 'Do you provide advanced or predictive analytics?',
    answer:
      'Yes. We build forecasting and statistical analytics for use cases such as demand planning, churn analysis, and segmentation. When a machine-learning model is the core product rather than one component of an analytics environment, it is scoped as a separate AI or machine-learning development engagement.',
  },
  {
    question: 'Which tools and technologies do you use?',
    answer:
      'Our stack may include Snowflake, BigQuery, Redshift, and Databricks for data platforms; dbt, Airflow, Fivetran, Spark, and Kafka for pipelines; and Power BI, Tableau, Looker, and Metabase for BI. We also use SQL, Python, and R across AWS, Azure, and GCP, while adapting the architecture to the organization’s existing environment and requirements.',
  },
  {
    question: 'Do you support the analytics environment after launch?',
    answer:
      'Yes. We can monitor pipelines, maintain data quality controls, and support the analytics environment after launch. Ongoing operation and support can be provided, or the system can be transferred to an internal team with documentation and a structured handoff.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free data scoping consultation. Tell us about your data sources, current reporting environment, and the questions your teams need to answer. Our senior data engineers will define the scope, data plan, and recommended stack before you commit, and we will respond within one business day.',
  },
]

export const dataAnalyticsCityPages: Record<string, DataAnalyticsPageConfig> = {
  chicago: {
    hero: {
      breadcrumbLabel: 'Data Analytics Services in Chicago',
      badge: 'Data Analytics Services · Chicago',
      heading: 'Data Analytics Services Company in Chicago',
      description:
        'Analytics projects often stall because of fragmented data, unreliable pipelines, and reporting that business teams cannot consistently trust. Syntecho is a data analytics services company in Chicago that builds and operates the full analytics stack, including data engineering, warehouses and lakehouses, BI, dashboards, and reporting for manufacturing, insurance, and logistics organizations.',
      bullets: [
        'BI, dashboards, and reporting designed for real business decisions',
        'Data engineering, pipelines, and warehouse/lakehouse',
        'Advanced and predictive analytics built on reliable data',
      ],
      ctaLabel: 'Talk to Our Data Team',
      ctaMicrocopy: 'Senior data engineers  ·  Data you can trust  ·  Free data scoping consultation',
      trustStats: commonTrustStats,
    },
    trustLine: 'Analytics is only as good as the data under it, so we fix the pipeline and the warehouse, not just the chart on top.',
    painPoints: {
      title: 'Why Analytics Projects Stall',
      description: 'Analytics projects often break down below the dashboard layer because of fragmented data, unreliable pipelines, and inconsistent metrics.',
      items: [
        { title: 'Fragmented data.', description: 'Data stored across disconnected systems and spreadsheets makes reporting slow and difficult to standardize.' },
        { title: 'Unreliable pipelines.', description: 'Pipeline failures and delayed refreshes can leave dashboards incomplete or outdated.' },
        { title: 'Inconsistent dashboards.', description: 'When metrics do not reconcile, teams often return to separate spreadsheets and manual checks.' },
        { title: 'Reporting without decision context.', description: 'Reports may contain data without addressing the questions business teams need to answer.' },
      ],
      footer: 'Each issue requires coordinated data engineering and analytics work, including clean data, reliable pipelines, consistent metrics, and decision-ready reporting. These are the areas data analytics services in Chicago should address.',
    },
    services: {
      title: 'Our Data Analytics Services in Chicago',
      description: 'From data strategy to AI — engineering, cloud, and intelligence for Chicago businesses.',
      items: cityAnalyticsServices('chicago', 'Chicago'),
    },
    differentiators: {
      title: 'Why Chicago Companies Choose Our Data Analytics Services',
      items: [
        { title: 'End-to-End Delivery', description: 'We build the data engineering, warehouse or lakehouse, and BI layers as one coordinated analytics environment.' },
        { title: 'Data You Can Trust', description: 'Clean pipelines, quality checks, and numbers that reconcile.' },
        { title: 'Reliable Pipelines', description: 'Orchestrated and monitored to support reliable, timely data refreshes.' },
        { title: 'Decision-Ready Reporting', description: 'Reporting designed around the questions and decisions business teams need to address.' },
      ],
    },
    process: dataAnalyticsMainPageConfig.process,
    techStack: commonTechStack,
    caseStudy: {
      title: 'Review Analytics Delivery and BI Platform Work in Chicago',
      description: 'See how Syntecho supports Chicago teams with data engineering, trustworthy reporting, warehouse architecture, and analytics ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Questions About Data Analytics Services in Chicago',
      items: dataAnalyticsChicagoFaqs,
    },
    finalCta: {
      title: 'Build Analytics on Reliable, Decision-Ready Data in Chicago.',
      description: 'Tell us about your data sources and reporting needs. Our senior data engineers will define the scope for reliable pipelines, a structured warehouse or lakehouse, and dashboards designed around business decisions.',
      ctaLabel: 'Talk to Our Data Team',
    },
  },
  'new-york': {
    hero: {
      breadcrumbLabel: 'Data Analytics Services in New York',
      badge: 'Data Analytics Services · New York',
      heading: 'Data Analytics Services Company in New York',
      description:
        'Analytics projects often stall because of fragmented data, unreliable pipelines, and reporting that business teams cannot consistently trust. Syntecho is a data analytics services company in New York that builds and operates the full analytics stack, including data engineering, warehouses and lakehouses, BI, dashboards, and reporting for finance, healthcare, and logistics organizations.',
      bullets: [
        'BI, dashboards, and reporting designed for real business decisions',
        'Data engineering, pipelines, and warehouse/lakehouse',
        'Advanced and predictive analytics built on reliable data',
      ],
      ctaLabel: 'Talk to Our Data Team',
      ctaMicrocopy: 'Senior data engineers  ·  Data you can trust  ·  Free data scoping consultation',
      trustStats: commonTrustStats,
    },
    trustLine: 'Analytics is only as good as the data under it, so we fix the pipeline and the warehouse, not just the chart on top.',
    painPoints: {
      title: 'Why Analytics Projects Stall',
      description: 'Analytics projects often break down below the dashboard layer because of fragmented data, unreliable pipelines, and inconsistent metrics.',
      items: [
        { title: 'Fragmented data.', description: 'Data stored across disconnected systems and spreadsheets makes reporting slow and difficult to standardize.' },
        { title: 'Unreliable pipelines.', description: 'Pipeline failures and delayed refreshes can leave dashboards incomplete or outdated.' },
        { title: 'Inconsistent dashboards.', description: 'When metrics do not reconcile, teams often return to separate spreadsheets and manual checks.' },
        { title: 'Reporting without decision context.', description: 'Reports may contain data without addressing the questions business teams need to answer.' },
      ],
      footer: 'Each issue requires coordinated data engineering and analytics work, including clean data, reliable pipelines, consistent metrics, and decision-ready reporting. These are the areas data analytics services in New York should address.',
    },
    services: {
      title: 'Our Data Analytics Services in New York',
      description: 'From data strategy to AI — engineering, cloud, and intelligence for New York businesses.',
      items: cityAnalyticsServices('new-york', 'New York'),
    },
    differentiators: {
      title: 'Why New York Companies Choose Our Data Analytics Services',
      items: dataAnalyticsMainPageConfig.differentiators.items,
    },
    process: dataAnalyticsMainPageConfig.process,
    techStack: commonTechStack,
    caseStudy: {
      title: 'Review Analytics Delivery and BI Platform Work in New York',
      description: 'See how Syntecho supports New York teams with data engineering, trustworthy reporting, warehouse architecture, and analytics ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Questions About Data Analytics Services in New York',
      items: [
        {
          question: 'What does a data analytics services company in New York do compared with a consulting firm?',
          answer:
            'A data analytics services company designs, builds, and operates the analytics environment, including data pipelines, a warehouse or lakehouse, BI, dashboards, and reporting. Consulting engagements typically focus on strategy, assessments, measurement frameworks, and roadmaps. This service is intended for New York organizations that need the analytics stack implemented and supported.',
        },
        ...dataAnalyticsMainFaqs.slice(1),
      ],
    },
    finalCta: {
      title: 'Build Analytics on Reliable, Decision-Ready Data in New York.',
      description: 'Tell us about your data sources and reporting needs. Our senior data engineers will define the scope for reliable pipelines, a structured warehouse or lakehouse, and dashboards designed around business decisions.',
      ctaLabel: 'Talk to Our Data Team',
    },
  },
  orlando: buildNextDataAnalyticsCityPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    regionLabel: 'Orlando and Central Florida',
    trustSummary:
      'Data analytics for Orlando companies: strategy, data engineering, BI, and data science for teams tired of dashboards nobody trusts. Syntecho scopes analytics around business value and works across your existing stack.',
    trustLine:
      'Orlando teams run lean and cannot fund analytics work with no clear business case. As a data and analytics company in Orlando, we scope pipelines, models, and dashboards around decisions, adoption, and measurable operating value.',
    workWithAnswer:
      'Yes. We work with Orlando and Central Florida teams across SaaS and product, healthcare, hospitality, and other industries, with lean teams, business-value priorities, and a security review.',
    finalTitle: 'Turn Data Into Decisions in Orlando',
    finalDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope the work around the clearest business case first.',
  }),
  tampa: buildNextDataAnalyticsCityPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    regionLabel: 'Tampa and Tampa Bay',
    trustSummary:
      'Data analytics for Tampa companies: strategy, data engineering, BI, and data science for teams tired of dashboards nobody trusts. Syntecho scopes analytics around business value and works across your existing stack.',
    trustLine:
      'Tampa teams run lean and cannot fund analytics work with no clear business case. As a data and analytics company in Tampa, we scope pipelines, models, and dashboards around decisions, adoption, and measurable operating value.',
    workWithAnswer:
      'Yes. We work with Tampa and Tampa Bay teams across SaaS and product, healthcare, hospitality, and other industries, with lean teams, business-value priorities, and a security review.',
    finalTitle: 'Turn Data Into Decisions in Tampa',
    finalDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope the work around the clearest business case first.',
  }),
  raleigh: buildNextDataAnalyticsCityPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    regionLabel: 'Raleigh and Research Triangle',
    trustStat1: '50+ · Data & Analytics Engagements Delivered',
    trustSummary:
      'Data analytics for Raleigh companies: strategy, data engineering, BI, and data science for teams tired of dashboards nobody trusts. Syntecho scopes analytics around business value and works across your existing stack.',
    trustLine:
      'Raleigh teams run lean and cannot fund analytics work with no clear business case. As a data and analytics company in Raleigh, we scope pipelines, models, and dashboards around decisions, adoption, and measurable operating value.',
    workWithAnswer:
      'Yes. We work with Raleigh and Research Triangle teams across SaaS and product, healthcare, hospitality, and other industries, with lean teams, business-value priorities, and a security review.',
    finalTitle: 'Turn Data Into Decisions in Raleigh',
    finalDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope the work around the clearest business case first.',
  }),
  nashville: buildNextDataAnalyticsCityPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    regionLabel: 'Nashville and Middle Tennessee',
    heroDescription:
      'Most Nashville companies have plenty of data but still make decisions on gut and spreadsheets: reports nobody trusts, numbers that disagree, dashboards no one uses. Syntecho is a data analytics company in Nashville that does the work on your data, from strategy and data engineering to BI, data science, and governance.',
    trustSummary:
      'Data analytics for Nashville companies: strategy, data engineering, BI, and data science instead of dashboards nobody trusts. A data analytics services company in Nashville that prioritizes analytics around business value, tool-agnostic across your stack.',
    trustLine:
      'Nashville teams run lean and cannot fund analytics without a clear business case. As a data and analytics company in Nashville, we prioritize pipelines, models, and dashboards around business value.',
    workWithAnswer:
      'Yes. We work with Nashville and Middle Tennessee teams across SaaS and product, healthcare, hospitality and tourism-tech, and other industries, with lean teams, priorities tied to business value, and a security review.',
    finalTitle: 'Focus Analytics on Business Value, in Nashville',
    finalDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope it around the work most likely to justify its cost.',
    ctaMicrocopy: 'Data analytics company · Tool-agnostic',
    thirdBullet:
      'Prioritized around business value: we start with the work most likely to justify its cost',
    trustStat2: 'Business-Case First · Analytics Prioritized by Business Value',
    trustStat4:
      'Tool-Agnostic · Snowflake · dbt · Power BI · PII handling, access controls, and audit logging',
    differentiator1Title: 'Among Data Analytics Services Companies in Nashville:',
    differentiator1Description:
      'Strategy, engineering, BI, and data science under one team, so discovery starts from context, not zero. A data analytics services company in Nashville that does the build, not only the deck.',
    differentiator3Title: 'Scoped for Business Value:',
    differentiator3Description:
      'We prioritize analytics with a clear business case, based on hours saved and decisions improved, before the nice-to-haves.',
    painTitle: "Why Your Data Doesn't Drive Decisions",
    painDescription:
      'Most companies collect plenty of data. It works until leaders cannot trust the numbers, data sits siloed across tools, and reports look backward instead of guiding the next decision. Here is where that gap costs you.',
    painItem4Title: 'Analytics lacks a clear business case.',
    painItem4Description:
      'Tools get bought and dashboards get built without a clear business case, so a lean team ends up funding work that may not justify its cost.',
    painFooter:
      'The right data analytics company closes the gap: a warehouse, trusted metrics, and decision-focused analytics turn scattered data into decisions your team acts on, starting where the business case is clearest.',
    faqIntroAnswer:
      'As a data analytics company, we do the work on your data: data engineering, BI, data science, and dashboards. Data analytics consulting leans more toward advisory and strategy. Here, data science means advisory analytics, not AI features inside your product.',
    faqStackAnswer:
      'Yes, we are tool-agnostic: Snowflake, BigQuery, Redshift, or Databricks; dbt and Airflow; Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack for the job.',
    faqRoiAnswer:
      'No. Outcomes depend on data quality and adoption, so we scope and advise without promising specific percentages. Governance and privacy focus on PII handling, access controls, and audit logging.',
    faqBusinessCaseQuestion: 'How do we evaluate the business case for analytics work?',
    faqBusinessCaseAnswer:
      'We start where the business case is clear: hours of manual reporting, the cost of errors in real numbers, and which decisions improve. We phase and estimate before the build, then expand based on business value, without promising a savings percentage or a payback date.',
    faqTimelineAnswer:
      'It is phased: an assessment and roadmap first, then sprints on pipelines, BI, and models. The timeline depends on scope and the state of your data.',
    faqFixAnswer:
      "Yes. We audit data quality, align metric definitions, and rebuild the pipelines and dashboards around the decisions they are meant to support.",
    processStep1Description:
      'Current data, tools, and the decisions the business needs to make. Deliverable: assessment and analytics roadmap.',
    processStep2Description:
      'Use-case prioritization by business value, data architecture, and metric definitions. Deliverable: design and prioritized backlog.',
    processStep4Description:
      'Validate analytics against real decisions and enable the team. Deliverable: validated analytics and enablement.',
    processStep5Description:
      'Ongoing analytics, governance, and roadmap. Deliverable: SLA and roadmap.',
    techStackDataScience: ['Python', 'scikit-learn', 'notebooks', 'MLflow (advisory)'],
    techStackGovernance: ['Cataloging', 'lineage', 'access controls', 'PII handling', 'audit logging'],
  }),
  'west-palm-beach': buildNextDataAnalyticsCityPage({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    regionLabel: 'West Palm Beach and South Florida',
    trustSummary:
      'Data analytics for West Palm Beach companies: strategy, data engineering, BI, and data science for teams tired of dashboards nobody trusts. Syntecho scopes analytics around business value and works across your existing stack.',
    trustLine:
      'West Palm Beach teams run lean and cannot fund analytics work with no clear business case. As a data and analytics company in West Palm Beach, we scope pipelines, models, and dashboards around decisions, adoption, and measurable operating value.',
    workWithAnswer:
      'Yes. We work with West Palm Beach and South Florida teams across SaaS and product, healthcare, hospitality, and other industries, with lean teams, business-value priorities, and a security review.',
    finalTitle: 'Turn Data Into Decisions in West Palm Beach',
    finalDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope the work around the clearest business case first.',
    techStackDataScience: ['Python', 'scikit-learn', 'notebooks', 'MLflow (advisory)'],
  }),
  houston: {
    hero: {
      breadcrumbLabel: 'Data Analytics Services in Houston',
      badge: 'Data Analytics Services · Houston',
      heading: 'Data Analytics Services Company in Houston',
      description:
        'Analytics projects often stall because of fragmented data, unreliable pipelines, and reporting that business teams cannot consistently trust. Syntecho is a data analytics services company in Houston that builds and operates the full analytics stack, including data engineering, warehouses and lakehouses, BI, dashboards, and reporting for energy, industrial, and healthcare organizations.',
      bullets: [
        'BI, dashboards, and reporting designed for real business decisions',
        'Data engineering, pipelines, and warehouse/lakehouse',
        'Advanced and predictive analytics built on reliable data',
      ],
      ctaLabel: 'Talk to Our Data Team',
      ctaMicrocopy: 'Senior data engineers  ·  Data you can trust  ·  Free data scoping consultation',
      trustStats: commonTrustStats,
    },
    trustLine: 'Analytics is only as good as the data under it, so we fix the pipeline and the warehouse, not just the chart on top.',
    painPoints: {
      title: 'Why Analytics Projects Stall',
      description: 'Analytics projects often break down below the dashboard layer because of fragmented data, unreliable pipelines, and inconsistent metrics.',
      items: [
        { title: 'Fragmented data.', description: 'Data stored across disconnected systems, spreadsheets, and sensor feeds makes reporting slow and difficult to standardize.' },
        { title: 'Unreliable pipelines.', description: 'Pipeline failures and delayed refreshes can leave dashboards incomplete or outdated.' },
        { title: 'Inconsistent dashboards.', description: 'When metrics do not reconcile, teams often return to separate spreadsheets and manual checks.' },
        { title: 'Reporting without decision context.', description: 'Reports may contain data without addressing the questions business teams need to answer.' },
      ],
      footer: 'Each issue requires coordinated data engineering and analytics work, including clean data, reliable pipelines, consistent metrics, and decision-ready reporting. These are the areas data analytics services in Houston should address.',
    },
    services: {
      title: 'Our Data Analytics Services in Houston',
      description: 'From data strategy to AI — engineering, cloud, and intelligence for Houston businesses.',
      items: cityAnalyticsServices('houston', 'Houston'),
    },
    differentiators: {
      title: 'Why Houston Companies Choose Our Data Analytics Services',
      items: dataAnalyticsMainPageConfig.differentiators.items,
    },
    process: dataAnalyticsMainPageConfig.process,
    techStack: commonTechStack,
    caseStudy: {
      title: 'Review Analytics Delivery and BI Platform Work in Houston',
      description: 'See how Syntecho supports Houston teams with data engineering, trustworthy reporting, warehouse architecture, and analytics ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Questions About Data Analytics Services in Houston',
      items: [
        {
          question: 'What does a data analytics services company in Houston do compared with a consulting firm?',
          answer:
            'A data analytics services company designs, builds, and operates the analytics environment, including data pipelines, a warehouse or lakehouse, BI, dashboards, and reporting. Consulting engagements typically focus on strategy, assessments, measurement frameworks, and roadmaps. This service is intended for Houston organizations that need the analytics stack implemented and supported.',
        },
        {
          question: 'Do you build dashboards and BI?',
          answer:
            'Yes. We build BI solutions and dashboards in Power BI, Tableau, Looker, and Metabase. They are developed on modeled, validated data and designed around the business questions, workflows, and KPIs that matter to each team.',
        },
        {
          question: 'Do you provide data engineering, pipeline, and warehouse services?',
          answer:
            'Yes. We build ingestion workflows, ETL or ELT pipelines, orchestration, and warehouse or lakehouse environments using platforms such as Snowflake, BigQuery, Redshift, and Databricks. Tools may include dbt, Airflow, Fivetran, Spark, and Kafka, particularly when the project involves high-volume sensor or time-series data.',
        },
        {
          question: 'Can you improve fragmented or unreliable data?',
          answer:
            'Yes. We connect fragmented data sources, including sensor feeds, implement validation and testing, and rebuild unreliable pipelines and models. The goal is to create consistent metrics and dependable refresh processes before dashboards and reporting are expanded.',
        },
        {
          question: 'Do you provide advanced or predictive analytics?',
          answer:
            'Yes. We build forecasting and statistical analytics for use cases such as demand planning and anomaly detection. When a machine-learning model is the core product rather than one component of an analytics environment, it is scoped as a separate AI or machine-learning development engagement.',
        },
        ...dataAnalyticsMainFaqs.slice(5),
      ],
    },
    finalCta: {
      title: 'Build Analytics on Reliable, Decision-Ready Data in Houston.',
      description: 'Tell us about your data sources and reporting needs. Our senior data engineers will define the scope for reliable pipelines, a structured warehouse or lakehouse, and dashboards designed around business decisions.',
      ctaLabel: 'Talk to Our Data Team',
    },
  },
  cleveland: {
    hero: {
      breadcrumbLabel: 'Data Analytics Services in Cleveland',
      badge: 'Data Analytics Services · Cleveland',
      heading: 'Data Analytics Services Company in Cleveland',
      description:
        'Most analytics projects stall because of messy data, brittle pipelines, and dashboards teams do not trust. Syntecho is a data analytics services company in Cleveland that builds and runs the full stack: data engineering, warehouse, BI, dashboards, and reporting for manufacturers, healthcare organizations, and banks in NE Ohio.',
      bullets: [
        'BI, dashboards, and reporting people actually use',
        'Data engineering, pipelines, and warehouse/lakehouse',
        'Advanced and predictive analytics on trustworthy data, with clear ROI',
      ],
      ctaLabel: 'Talk to Our Data Team',
      ctaMicrocopy: 'Senior data engineers  ·  Data you can trust  ·  Free data scoping consultation',
      trustStats: commonTrustStats,
    },
    trustLine: 'Analytics is only as good as the data under it, so we fix the pipeline and the warehouse and make sure it delivers practical value.',
    painPoints: {
      title: 'Why Analytics Projects Stall',
      description: 'Analytics projects fail less because of the dashboard itself and more because of what sits underneath: messy data, brittle pipelines, and numbers teams cannot confidently use.',
      items: [
        { title: 'Messy, scattered data.', description: 'It lives in silos and spreadsheets, so every report starts from scratch.' },
        { title: 'Brittle pipelines.', description: 'Pipelines break or data goes stale, leaving dashboards inaccurate or out of date.' },
        { title: 'Dashboards teams do not trust.', description: 'Numbers don’t reconcile, so people fall back to their own spreadsheets.' },
        { title: 'Reports that don’t answer the question.', description: 'The analytics exists, but it does not support real decisions or demonstrate ROI.' },
      ],
      footer: 'Each one is a data engineering and analytics problem: clean data, reliable pipelines, trustworthy reporting. That’s what data analytics services in Cleveland should deliver.',
    },
    services: {
      title: 'Our Data Analytics Services in Cleveland',
      description: 'From data strategy to AI — engineering, cloud, and intelligence for Cleveland businesses.',
      items: cityAnalyticsServices('cleveland', 'Cleveland'),
    },
    differentiators: {
      title: 'Why Cleveland Companies Choose Our Data Analytics Services',
      items: [
        { title: 'Full Stack', description: 'We handle data engineering, the warehouse, and BI, not just the dashboard layer.' },
        { title: 'Data You Can Trust', description: 'Clean pipelines, quality checks, and numbers that reconcile.' },
        { title: 'Reliable Pipelines', description: 'Orchestrated, monitored, and built to keep data current.' },
        { title: 'Practical & ROI-Focused', description: 'Scoped around the decisions that matter, so the project delivers measurable value.' },
      ],
    },
    process: {
      title: 'How We Deliver',
      steps: [
        { number: '01', title: 'Discovery & Data Audit', description: 'We map data sources, questions, current state, and ROI goals. Deliverable: scope and data plan.' },
        { number: '02', title: 'Architecture & Modeling', description: 'We design the warehouse/lakehouse and data model. Deliverable: architecture and model.' },
        { number: '03', title: 'Build Pipelines & Warehouse', description: 'We build ingestion, ETL/ELT, and the warehouse. Deliverable: working data pipeline.' },
        { number: '04', title: 'BI, Dashboards & Reporting', description: 'We build dashboards and reporting on trusted data. Deliverable: live dashboards.' },
        { number: '05', title: 'Run, Monitor & Support', description: 'We provide monitoring, data quality management, and support. Deliverable: running analytics, support, and an SLA.' },
      ],
    },
    techStack: commonTechStack,
    caseStudy: {
      title: 'Review Analytics Delivery and BI Platform Work in Cleveland',
      description: 'See how Syntecho supports Cleveland teams with data engineering, trustworthy reporting, warehouse architecture, and analytics ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Questions About Data Analytics Services in Cleveland',
      items: [
        {
          question: 'What does a data analytics services company in Cleveland do, versus consulting?',
          answer:
            'We build and run analytics: data engineering and pipelines, the warehouse or lakehouse, BI and dashboards, and reporting, delivered and operated by senior data engineers. Consulting focuses on data strategy, what to measure, roadmaps, and assessments without building the stack; that is a separate engagement. If you need the analytics stack built, trusted, and running, this is the right service. If you need a strategy or assessment first, that is consulting.',
        },
        {
          question: 'Do you build dashboards and BI?',
          answer:
            'Yes. We build dashboards and BI in Power BI, Tableau, Looker, and Metabase on top of modeled, trustworthy data so the numbers reconcile and teams can use them confidently. We design them around the questions and metrics that matter rather than producing dashboards overloaded with charts.',
        },
        {
          question: 'Do you do data engineering, pipelines, and the warehouse?',
          answer:
            'Yes, this is the foundation. We build ingestion, ETL/ELT, orchestration, and the warehouse or lakehouse (Snowflake, BigQuery, Redshift, Databricks), using tools like dbt, Airflow, Fivetran, and Spark, so data is clean, modeled, and reliable before anything sits on top of it.',
        },
        {
          question: 'Can you fix our messy or untrusted data?',
          answer:
            'Yes, and it is often where we start. We connect scattered sources, add data quality checks and testing, and rebuild pipelines so numbers reconcile and stay current. Untrusted data is usually a pipeline and modeling problem rather than a dashboard problem, so we address the underlying issue instead of only changing the dashboard layer.',
        },
        {
          question: 'Do you do advanced or predictive analytics?',
          answer:
            'Yes. We build forecasting and statistical models on top of trusted data, including demand forecasting, churn analysis, segmentation, and similar use cases. If a machine-learning model is the core product rather than analytics on your data, that is a custom AI/ML build and a separate engagement; we will identify the right path during scoping.',
        },
        {
          question: 'Will it pay off (ROI)?',
          answer:
            'That is how we scope it. For NE Ohio manufacturers, health systems, and banks, we set ROI goals during discovery and design the analytics around the decisions that matter rather than overbuilding. We prefer a focused stack that delivers measurable value over a broader solution that may not be fully used.',
        },
        {
          question: 'Do you run it after launch?',
          answer:
            'Yes. We monitor pipelines, track data quality, and support the analytics after go-live so it continues to work as sources and requirements change. We can operate it on an ongoing basis or hand it over to your team with documentation, depending on your preferred operating model.',
        },
        {
          question: 'How do we start?',
          answer:
            'With a free data scoping consultation. Tell us your data sources and the questions you need answered, and senior data engineers scope the work, the data plan, and the stack before you commit. We respond within one business day.',
        },
      ],
    },
    finalCta: {
      title: 'Build Analytics on Data You Can Trust, With Clear ROI in Cleveland.',
      description: 'Tell us your data sources and the questions you need answered. We’ll scope the work with senior data engineers: clean pipelines, a solid warehouse, and dashboards teams use, with clear ROI.',
      ctaLabel: 'Talk to Our Data Team',
    },
  },
  dallas: {
    hero: {
      breadcrumbLabel: 'Data Analytics Services in Dallas',
      badge: 'Data Analytics Services · Dallas',
      heading: 'Data Analytics Services Company in Dallas',
      description:
        'Most analytics projects stall because of messy data, brittle pipelines, and dashboards teams do not trust. Syntecho is a data analytics services company in Dallas that builds and runs the full stack: data engineering, warehouse, BI, dashboards, and reporting for enterprise, finance, and retail organizations, built to scale.',
      bullets: [
        'BI, dashboards, and reporting people actually use',
        'Data engineering, pipelines, and warehouse/lakehouse',
        'Advanced and predictive analytics on trustworthy data, built to scale',
      ],
      ctaLabel: 'Talk to Our Data Team',
      ctaMicrocopy: 'Senior data engineers  ·  Data you can trust  ·  Free data scoping consultation',
      trustStats: commonTrustStats,
    },
    trustLine: 'Analytics is only as good as the data under it, so we fix the pipeline and the warehouse and build it to scale as data grows.',
    painPoints: {
      title: 'Why Analytics Projects Stall',
      description: 'Analytics projects fail less because of the dashboard itself and more because of what sits underneath: messy data, brittle pipelines, and reporting that struggles as the business grows.',
      items: [
        { title: 'Messy, scattered data.', description: 'It lives in silos and spreadsheets, so every report starts from scratch.' },
        { title: 'Brittle pipelines.', description: 'Pipelines break or data goes stale, leaving dashboards inaccurate or out of date.' },
        { title: 'Does not scale reliably.', description: 'It works at a smaller volume but struggles as data, sources, and users grow.' },
        { title: 'Reports that don’t answer the question.', description: 'The analytics exists, but it does not support real decisions.' },
      ],
      footer: 'Each one is a data engineering and analytics problem: clean data, reliable pipelines, scale. That’s what data analytics services in Dallas should deliver.',
    },
    services: {
      title: 'Our Data Analytics Services in Dallas',
      description: 'From data strategy to AI — engineering, cloud, and intelligence for Dallas businesses.',
      items: cityAnalyticsServices('dallas', 'Dallas'),
    },
    differentiators: {
      title: 'Why Dallas Companies Choose Our Data Analytics Services',
      items: [
        { title: 'Full Stack', description: 'We handle data engineering, the warehouse, and BI, not just the dashboard layer.' },
        { title: 'Data You Can Trust', description: 'Clean pipelines, quality checks, and numbers that reconcile.' },
        { title: 'Reliable Pipelines', description: 'Orchestrated, monitored, and built to keep data current.' },
        { title: 'Built to Scale', description: 'Warehouse and pipelines that hold up as data, sources, and users grow.' },
      ],
    },
    process: {
      title: 'How We Deliver',
      steps: [
        { number: '01', title: 'Discovery & Data Audit', description: 'We map data sources, questions, and the current state. Deliverable: scope and data plan.' },
        { number: '02', title: 'Architecture & Modeling', description: 'We design a scalable warehouse/lakehouse and data model. Deliverable: architecture and model.' },
        { number: '03', title: 'Build Pipelines & Warehouse', description: 'We build ingestion, ETL/ELT, and the warehouse. Deliverable: working data pipeline.' },
        { number: '04', title: 'BI, Dashboards & Reporting', description: 'We build dashboards and reporting on trusted data. Deliverable: live dashboards.' },
        { number: '05', title: 'Run, Scale & Support', description: 'We provide monitoring, data quality management, scaling, and support. Deliverable: running analytics, support, and an SLA.' },
      ],
    },
    techStack: {
      title: 'Technologies and Platforms We Use for Data Analytics',
      tabs: [
        { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
        { label: 'Pipelines / ELT', items: ['dbt', 'Airflow', 'Fivetran', 'Spark', 'Kafka'] },
        { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
        { label: 'Languages', items: ['SQL', 'Python', 'R'] },
        { label: 'Cloud / Scale', items: ['AWS', 'Azure', 'GCP', 'autoscaling'] },
        { label: 'Quality / Ops', items: ['Data quality', 'testing', 'monitoring', 'observability'] },
      ],
    },
    caseStudy: {
      title: 'Review Analytics Delivery and BI Platform Work in Dallas',
      description: 'See how Syntecho supports Dallas teams with data engineering, trustworthy reporting, warehouse architecture, and analytics ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: 'Questions About Data Analytics Services in Dallas',
      items: [
        {
          question: 'What does a data analytics services company in Dallas do, versus consulting?',
          answer:
            'We build and run analytics: data engineering and pipelines, the warehouse or lakehouse, BI and dashboards, and reporting, delivered and operated by senior data engineers. Consulting focuses on data strategy, what to measure, roadmaps, and assessments without building the stack; that is a separate engagement. If you need the analytics stack built, trusted, and running, this is the right service. If you need a strategy or assessment first, that is consulting.',
        },
        {
          question: 'Do you build dashboards and BI?',
          answer:
            'Yes. We build dashboards and BI in Power BI, Tableau, Looker, and Metabase on top of modeled, trustworthy data so the numbers reconcile and teams can use them confidently. We design them around the questions and metrics that matter rather than producing dashboards overloaded with charts.',
        },
        {
          question: 'Do you do data engineering, pipelines, and the warehouse?',
          answer:
            'Yes, this is the foundation. We build ingestion, ETL/ELT, orchestration, and the warehouse or lakehouse (Snowflake, BigQuery, Redshift, Databricks), using tools like dbt, Airflow, Fivetran, and Spark, so data is clean, modeled, and reliable before anything sits on top of it.',
        },
        {
          question: 'Can you fix our messy or untrusted data?',
          answer:
            'Yes, and it is often where we start. We connect scattered sources, add data quality checks and testing, and rebuild pipelines so numbers reconcile and stay current. Untrusted data is usually a pipeline and modeling problem rather than a dashboard problem, so we address the underlying issue instead of only changing the dashboard layer.',
        },
        {
          question: 'Do you do advanced or predictive analytics?',
          answer:
            'Yes. We build forecasting and statistical models on top of trusted data, including demand forecasting, churn analysis, segmentation, and similar use cases. If a machine-learning model is the core product rather than analytics on your data, that is a custom AI/ML build and a separate engagement; we will identify the right path during scoping.',
        },
        {
          question: 'Can it scale as our data grows?',
          answer:
            'Yes, and for Dallas enterprises and growth-stage companies, that is often the goal. We design scalable warehouse and lakehouse architecture and pipelines with autoscaling cloud infrastructure so analytics continues to perform as data volume, sources, and users grow.',
        },
        {
          question: 'Do you run it after launch?',
          answer:
            'Yes. We monitor pipelines, track data quality, scale the infrastructure, and support the analytics after go-live so it continues to work as sources and requirements change. We can operate it on an ongoing basis or hand it over to your team with documentation, depending on your preferred operating model.',
        },
        {
          question: 'How do we start?',
          answer:
            'With a free data scoping consultation. Tell us your data sources and the questions you need answered, and senior data engineers scope the work, the data plan, and the stack before you commit. We respond within one business day.',
        },
      ],
    },
    finalCta: {
      title: 'Build Analytics on Data You Can Trust, Designed to Scale in Dallas.',
      description: 'Tell us your data sources and the questions you need answered. We’ll scope the work with senior data engineers: clean pipelines, a solid warehouse, and dashboards teams use, built to scale.',
      ctaLabel: 'Talk to Our Data Team',
    },
  },
}

function buildNextDataAnalyticsCityPage(config: {
  citySlug: string
  cityName: string
  regionLabel: string
  heroDescription?: string
  trustSummary: string
  trustLine: string
  workWithAnswer: string
  finalTitle: string
  finalDescription: string
  ctaMicrocopy?: string
  trustStat1?: string
  thirdBullet?: string
  trustStat2?: string
  trustStat4?: string
  differentiator1Title?: string
  differentiator1Description?: string
  differentiator3Title?: string
  differentiator3Description?: string
  painTitle?: string
  painDescription?: string
  painItem4Title?: string
  painItem4Description?: string
  painFooter?: string
  faqIntroAnswer?: string
  faqStackAnswer?: string
  faqRoiAnswer?: string
  faqBusinessCaseQuestion?: string
  faqBusinessCaseAnswer?: string
  faqTimelineAnswer?: string
  faqFixAnswer?: string
  processStep1Description?: string
  processStep2Description?: string
  processStep4Description?: string
  processStep5Description?: string
  techStackDataScience?: string[]
  techStackGovernance?: string[]
}) {
  return {
    hero: {
      breadcrumbLabel: `Data Analytics Services in ${config.cityName}`,
      badge: `Data Analytics Services · ${config.cityName}`,
      heading: `Data Analytics Company in ${config.cityName}`,
      description:
        config.heroDescription ??
        `Many ${config.cityName} companies have plenty of data but still make decisions from spreadsheets and gut feel: reports nobody fully trusts, numbers that do not match, and dashboards no one uses. Syntecho is a data analytics company in ${config.cityName} that starts with the clearest business case first, from strategy and data engineering to BI, data science, and governance.`,
      bullets: [
        'Data strategy, engineering, and pipelines: warehouse, ELT, and modeling',
        'BI, dashboards, and data science tied to the decisions you actually make',
        config.thirdBullet ?? 'Scoped around business value: we start with analytics work most likely to justify its cost',
      ],
      ctaLabel: 'Talk to Us About Your Data',
      ctaMicrocopy: config.ctaMicrocopy ?? 'Data analytics company · Tool-agnostic · Build and support',
      trustStats: [
        { value: config.trustStat1 ?? '50+ Data & Analytics Engagements Delivered', valueClassName: 'text-lg md:text-xl' },
        { value: config.trustStat2 ?? 'Payback-First · Analytics Scoped Around Business Value', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Stack · Strategy · Engineering · BI · Data Science', valueClassName: 'text-base md:text-lg' },
        { value: config.trustStat4 ?? 'Tool-Agnostic · Snowflake · dbt · Power BI', valueClassName: 'text-base md:text-lg' },
      ],
      trustSummary: config.trustSummary,
    },
    trustLine: config.trustLine,
    painPoints: {
      title: config.painTitle ?? 'Why Your Data Does Not Drive Decisions',
      description:
        config.painDescription ??
        'Most companies collect plenty of data. The problem starts when leaders cannot trust the numbers, data sits siloed across tools, and reports look backward instead of guiding the next decision. Here is where that gap costs you.',
      items: [
        {
          title: 'Dashboards nobody trusts.',
          description:
            'Metrics are defined differently in each tool, so numbers disagree and teams fall back on their own spreadsheets.',
        },
        {
          title: 'Data siloed across tools.',
          description:
            'Without a warehouse and pipelines, data is scattered and re-keyed, so there is no single version of the numbers.',
        },
        {
          title: 'Reports look backward, not forward.',
          description:
            'Analytics describe what happened but do not inform the decision in front of you, so they do not change what you do.',
        },
        {
          title: config.painItem4Title ?? 'Analytics costs more than it returns.',
          description:
            config.painItem4Description ??
            'Tools get bought and dashboards get built without a business case, so a lean team ends up funding work that never earns its keep.',
        },
      ],
      footer:
        config.painFooter ??
        'The right data analytics company closes the gap: a warehouse, trusted metrics, and decision-focused analytics turn scattered data into decisions your team can act on, starting where the business case is clearest.',
    },
    services: {
      title: `Data, AI & Technology Services in ${config.cityName}`,
      description:
        `Beyond data analytics — the consulting, AI, cloud, enterprise, and software services that help ${config.cityName} businesses turn data into scalable operational capabilities.`,
      items: [
        { title: 'Data Analytics Consulting', description: 'Define data strategy, architecture, governance, reporting priorities, and an actionable analytics roadmap.', href: `/data-analytics-consulting/${config.citySlug}`, icon: Briefcase },
        { title: 'AI Software Development', description: 'Build intelligent applications, predictive models, and automation powered by business data.', href: `/ai-software-development/${config.citySlug}`, icon: Bot },
        { title: 'Cloud Migration', description: 'Move data platforms and analytics workloads to secure, scalable cloud infrastructure.', href: `/cloud-migration/${config.citySlug}`, icon: Cloud },
        { title: 'Enterprise Software Development', description: 'Connect analytics with large-scale applications, workflows, and organization-wide business systems.', href: `/enterprise-software-development/${config.citySlug}`, icon: Building2 },
        { title: 'Software Consulting', description: 'Plan the architecture, integrations, and implementation approach for complex data-driven solutions.', href: `/software-consulting/${config.citySlug}`, icon: Briefcase },
        { title: 'IT Consulting', description: 'Align analytics initiatives with infrastructure, security, technology strategy, and operational requirements.', href: `/it-consulting/${config.citySlug}`, icon: Briefcase },
      ],
    },
    differentiators: {
      title: 'Why Teams Run Their Analytics With Syntecho',
      items: [
        {
          title: config.differentiator1Title ?? 'Full-Stack Analytics Delivery.',
          description:
            config.differentiator1Description ??
            'Strategy, engineering, BI, and data science sit under one delivery team, so the work starts from business context instead of another slide deck.',
        },
        {
          title: 'Decision-Focused.',
          description:
            'Analytics tied to the decisions and metrics that matter, not vanity dashboards.',
        },
        {
          title: config.differentiator3Title ?? 'Scoped for Business Value.',
          description:
            config.differentiator3Description ??
            'We prioritize analytics with a clear business case, such as hours saved, fewer reporting errors, or better operating decisions, before nice-to-haves.',
        },
        {
          title: 'Tool-Agnostic.',
          description:
            'The right stack for your data and team, not a one-vendor pitch.',
        },
      ],
    },
    process: {
      title: 'How We Work',
      steps: [
        {
          number: '01',
          title: 'Discovery & Data Assessment',
          description:
            config.processStep1Description ??
            'current data, tools, and decisions the business needs to make. Deliverable: assessment and analytics roadmap.',
        },
        {
          number: '02',
          title: 'Prioritize & Design',
          description:
            config.processStep2Description ??
            'use-case prioritization by business value, data architecture, and metric definitions. Deliverable: design and prioritized backlog.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'pipelines, models, and dashboards built in sprints. Deliverable: tested analytics increments each sprint.',
        },
        {
          number: '04',
          title: 'Validate & Enable',
          description:
            config.processStep4Description ??
            'validate analytics against real decisions and enable the team. Deliverable: validated analytics and enablement.',
        },
        {
          number: '05',
          title: 'Support & Evolve',
          description:
            config.processStep5Description ??
            'ongoing analytics, governance, and roadmap updates. Deliverable: support plan and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tech Stack',
      tabs: [
        { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
        { label: 'Transformation / Modeling', items: ['dbt', 'SQL', 'Python', 'Airflow', 'orchestration'] },
        { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
        { label: 'Data Science / ML', items: config.techStackDataScience ?? ['Python', 'scikit-learn', 'notebooks', 'MLflow'] },
        { label: 'Ingestion / Integration', items: ['Fivetran/Airbyte-class ELT', 'APIs', 'connectors'] },
        { label: 'Governance / Security', items: config.techStackGovernance ?? ['cataloging', 'lineage', 'access controls', 'PII handling', 'audit logging'] },
      ],
    },
    caseStudy: {
      title: `Review Analytics Delivery and BI Platform Work in ${config.cityName}`,
      description:
        'See how Syntecho supports teams with data engineering, trustworthy reporting, warehouse architecture, and analytics ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Data Analytics Services in ${config.cityName}`,
      items: [
        {
          question: 'What does a data analytics company do, and how is it different from data analytics consulting?',
          answer:
            config.faqIntroAnswer ??
            'As a data analytics company, we work directly with your data: data engineering, BI, data science, and dashboards. Data analytics consulting leans more toward advisory and strategy, which is a related service we can link to rather than duplicate here. In practice, the two scopes often overlap. Here, data science means advisory analytics, not AI features inside your product.',
        },
        {
          question: 'What data analytics work can you do?',
          answer:
            'Data strategy and maturity, warehouse/lakehouse and pipelines (ELT, dbt, modeling), BI and dashboards, data science and forecasting, governance and quality, and enablement.',
        },
        {
          question: 'Can you work with our existing data stack?',
          answer:
            config.faqStackAnswer ??
            'Yes. We work across Snowflake, BigQuery, Redshift, or Databricks; dbt and Airflow; Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack for the job.',
        },
        {
          question: 'Do you guarantee specific results or ROI?',
          answer:
            config.faqRoiAnswer ??
            'No. Outcomes depend on data quality, business context, and adoption, so we scope and advise without invented percentages. Governance and privacy are handled through PII controls, access controls, and audit logging, and we do not claim official tool-partner status without confirmation.',
        },
        {
          question: config.faqBusinessCaseQuestion ?? 'How do we know analytics work will pay off?',
          answer:
            config.faqBusinessCaseAnswer ??
            'We start where the business case is clearest: hours of manual reporting, the cost of errors, and decisions that can improve with trusted numbers. We phase and estimate before the build, then expand based on what is actually useful, without promising a savings percentage or a payback date.',
        },
        {
          question: `Do you work with ${config.cityName} companies?`,
          answer: config.workWithAnswer,
        },
        {
          question: 'How long does an engagement take?',
          answer:
            config.faqTimelineAnswer ??
            'It is phased: assessment and roadmap first, then sprints on pipelines, BI, and models. The timeline depends on scope and the state of your data.',
        },
        {
          question: 'Can you fix dashboards or pipelines we do not trust?',
          answer:
            config.faqFixAnswer ??
            'Yes. We audit data quality, align metric definitions, and rebuild pipelines and dashboards around the decisions they are meant to support.',
        },
      ],
    },
    finalCta: {
      title: config.finalTitle,
      description: config.finalDescription,
      ctaLabel: 'Talk to Us About Your Data',
    },
  } satisfies DataAnalyticsPageConfig
}

function industryPage(
  badge: string,
  heading: string,
  description: string,
  bullets: string[],
  trustStats: DataAnalyticsPageConfig['hero']['trustStats'],
  trustLine: string,
  painTitle: string,
  painDescription: string,
  painItems: DataAnalyticsPageConfig['painPoints']['items'],
  painFooter: string,
  servicesTitle: string,
  servicesDescription: string,
  servicesItems: CityHubServiceCard[],
  differentiatorsTitle: string,
  differentiatorsItems: DataAnalyticsPageConfig['differentiators']['items'],
  processSteps: DataAnalyticsPageConfig['process']['steps'],
  techTitle: string,
  techTabs: DataAnalyticsPageConfig['techStack']['tabs'],
  faqTitle: string,
  faqItems: DataAnalyticsPageConfig['faq']['items'],
  finalTitle: string,
  finalDescription: string,
): DataAnalyticsPageConfig {
  return {
    hero: {
      breadcrumbLabel: badge,
      badge,
      heading,
      description,
      bullets,
      ctaLabel: 'Talk to Our Data Team',
      ctaMicrocopy: 'Senior data engineers  ·  Data you can trust  ·  Free data scoping consultation',
      trustStats,
    },
    trustLine,
    painPoints: {
      title: painTitle,
      description: painDescription,
      items: painItems,
      footer: painFooter,
    },
    services: {
      title: servicesTitle,
      description: servicesDescription,
      items: servicesItems,
    },
    differentiators: {
      title: differentiatorsTitle,
      items: differentiatorsItems,
    },
    process: {
      title: 'How We Deliver',
      steps: processSteps,
    },
    techStack: {
      title: techTitle,
      tabs: techTabs,
    },
    caseStudy: {
      title: `Review ${badge.replace('Data Analytics · ', '')} Analytics Delivery and Reporting Work`,
      description: 'See how Syntecho supports teams with data engineering, trustworthy reporting, system integrations, and long-term analytics ownership.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: faqTitle,
      items: faqItems,
    },
    finalCta: {
      title: finalTitle,
      description: finalDescription,
      ctaLabel: 'Talk to Our Data Team',
    },
  }
}

export const dataAnalyticsIndustryPages: Record<string, DataAnalyticsPageConfig> = {
  'automotive-software-development': industryPage(
    'Data Analytics · Automotive',
    'Data Analytics Solutions for Automotive Industry in the USA',
    'Automotive data is scattered across plants, dealers, and vehicles, with MES, ERP, DMS, warranty, and telematics systems that do not always align. Syntecho builds data analytics for the automotive industry, including clean pipelines and dashboards for production, sales, warranty, and supply-chain data.',
    [
      'BI and dashboards on production, quality, and warranty',
      'Sales, inventory, and dealer performance reporting',
      'Supply chain and connected-vehicle/telematics data, in one place',
    ],
    [
      { value: '50+ Automotive Analytics Projects', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Production · Sales · Warranty · Supply Chain', valueClassName: 'text-base md:text-lg' },
      { value: 'Connected-Vehicle / Telematics Data', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Data Engineers with Automotive Experience', valueClassName: 'text-base md:text-lg' },
    ],
    'Automotive analytics needs to reconcile data across plants, dealers, and vehicles to support reliable quality, warranty, and sales reporting.',
    'Why Automotive Analytics Is Hard',
    'Automotive data spans plants, dealers, and vehicles, with MES, ERP, DMS, warranty, and telematics feeds that arrive quickly and do not always align.',
    [
      { title: 'Siloed systems.', description: 'MES, ERP, DMS, and warranty systems are not always connected, making reporting manual across plants and dealers.' },
      { title: 'High-volume vehicle data.', description: 'Connected-vehicle and telematics data can exceed what spreadsheets can handle reliably.' },
      { title: 'Numbers that do not reconcile.', description: 'Production, sales, and warranty data may not align, reducing trust in reports.' },
      { title: 'Late quality and warranty signals.', description: 'Defect and warranty trends may surface too late to support timely action.' },
    ],
    'Each one is a data engineering problem: connect plants, dealers, and vehicles, handle high-volume data, and reconcile production, sales, and warranty numbers.',
    'Data Analytics for Automotive Software',
    'Telemetry, inventory, and sales intelligence — plus the AI and systems behind it.',
    [
      { title: 'Web Development for Automotive', description: 'The dealer, inventory, and telematics platforms that generate your data.', href: '/web-development', icon: Globe },
      { title: 'AI Software Development', description: 'Predictive maintenance, demand forecasting, and connected-vehicle intelligence.', href: '/ai-software-development', icon: Bot },
      { title: 'ERP for Automotive', description: 'Unify inventory, parts, service, and sales data on one system.', href: '/erp/automotive-software-development', icon: Building2 },
      { title: 'Mobile App Development', description: 'Real-time telemetry and connected-vehicle data from the field.', href: '/mobile-app-development', icon: Smartphone },
      { title: 'Embedded Software Development', description: 'In-vehicle systems and firmware that stream operational data.', href: '/embedded-software-development', icon: Bot },
      { title: 'Custom CRM Development', description: 'Lead, customer, and dealership data management.', href: '/custom-crm-development', icon: Users },
    ],
    'Why Automotive Companies Choose Our Data Analytics Services',
    [
      { title: 'Automotive-Aware', description: 'Engineers who understand MES, DMS, warranty, and supply chain.' },
      { title: 'Built for High Volume', description: 'Pipelines that keep up with connected-vehicle and telematics data.' },
      { title: 'Reconciled Data', description: 'Production, sales, and warranty numbers that agree across plants and dealers.' },
      { title: 'Full Stack', description: 'Pipelines, warehouse, and BI, not just a dashboard on top.' },
    ],
    [
      { number: '01', title: 'Discovery & Data Audit', description: 'We map data sources (MES/ERP/DMS/telematics/warranty), questions, and volume. Deliverable: scope and data plan.' },
      { number: '02', title: 'Architecture & Modeling', description: 'We design a warehouse and model built for high-volume vehicle data. Deliverable: architecture and model.' },
      { number: '03', title: 'Build Pipelines & Integration', description: 'We build MES, ERP, DMS, and telematics pipelines and reconcile the data. Deliverable: reconciled data.' },
      { number: '04', title: 'Dashboards & Reporting', description: 'We build production, sales, and warranty dashboards. Deliverable: live dashboards.' },
      { number: '05', title: 'Run, Monitor & Support', description: 'We provide monitoring, data quality management, and support. Deliverable: running analytics, support, and an SLA.' },
    ],
    'Technologies and Platforms We Use for Automotive Analytics',
    [
      { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
      { label: 'Pipelines / Streaming', items: ['dbt', 'Airflow', 'Kafka', 'event streaming (telematics)'] },
      { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker'] },
      { label: 'Sources / Integration', items: ['MES', 'ERP', 'DMS', 'telematics/IoT', 'warranty systems'] },
      { label: 'Languages', items: ['SQL', 'Python', 'R'] },
      { label: 'Cloud / Ops', items: ['AWS', 'Azure', 'GCP', 'data quality', 'monitoring'] },
    ],
    'Questions About Data Analytics for Automotive',
    [
      {
        question: 'What does data analytics for the automotive industry mean, versus building automotive software or consulting?',
        answer:
          'We build and run analytics on your automotive data: BI and dashboards, pipelines, and reporting across production, sales, warranty, and supply chain. Building the software itself, dealer systems, connected-car platforms, or manufacturing systems, is a separate build service. Data strategy and advisory are consulting services. If you need one clear, reconciled view across plants, dealers, and vehicles, that is this.',
      },
      {
        question: 'Do you build production and quality dashboards?',
        answer:
          'Yes. We build plant throughput, OEE, and defect and quality dashboards on trusted data, so production performance and quality issues are visible across plants in one place. We design the metrics around how your operation measures them and connect the systems that feed them, including MES, ERP, and quality systems.',
      },
      {
        question: 'Which data can you work with, production, sales, or warranty?',
        answer:
          'All of these, plus supply chain and telematics data. We connect production and quality, sales and inventory and dealer, warranty and service, supply chain, and connected-vehicle data, then reconcile them so production, sales, and warranty numbers agree. Bringing these siloed sources together into trustworthy reporting is the core of automotive analytics work.',
      },
      {
        question: 'Can you connect MES, ERP, DMS, and telematics?',
        answer:
          'Yes. We build pipelines from manufacturing execution systems, ERP, dealer management systems, telematics and IoT, and warranty systems, so data flows into the warehouse reliably instead of being exported and re-keyed. We map exactly what needs to connect during discovery.',
      },
      {
        question: 'Can you handle connected-vehicle and high-volume telematics data?',
        answer:
          'Yes. We support connected-vehicle and high-volume telematics data. We build pipelines and a lakehouse designed for these workloads, using event streaming and tools like Databricks, so the platform can handle data volumes that spreadsheets or a small warehouse may not support reliably.',
      },
      {
        question: 'Do you do warranty and recall analytics?',
        answer:
          'Yes. We build warranty claims, recall, and aftermarket reporting on reconciled data, so defect and warranty trends surface earlier and can be traced back to production and supply chain. We tie warranty data to production and dealer data so the picture is connected, not isolated.',
      },
      {
        question: 'Do you do predictive maintenance or defect prediction?',
        answer:
          'We build reporting and analytics on defect, warranty, and vehicle data. If a predictive-maintenance model, defect-prediction engine, or a connected-vehicle machine-learning model is the core product, that is a custom AI or ML build and a separate engagement. For this service, we make the production, warranty, and vehicle data clean, reconciled, and visible.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free data scoping consultation. Tell us about your systems, including MES, ERP, DMS, and telematics, and the questions you need answered. Senior data engineers with automotive experience will scope the work, data plan, and expected volume before you commit. We respond within one business day.',
      },
    ],
    'Get One Clear View Across Plants, Dealers, and Vehicles.',
    'Tell us about your systems, including MES, ERP, DMS, and telematics, and the questions you need answered. We will scope the work with senior data engineers who have automotive experience, with an architecture designed for high-volume data.',
  ),
  'small-business': industryPage(
    'Data Analytics · Small Business',
    'Small Business Data Analytics Services in the USA',
    'You don’t need a data team or an enterprise budget to get useful analytics. Syntecho sets up right-sized data analytics for small business: the right tools and software for your size, clean data, and dashboards your team will use.',
    [
      'Right-sized dashboards and reports without unnecessary enterprise complexity',
      'The right analytics tools and software for your budget',
      'No in-house data team needed: we set it up and support it',
    ],
    [
      { value: '50+ Analytics Setups Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Right-Sized for Your Budget', valueClassName: 'text-base md:text-lg' },
      { value: 'BI · Dashboards · Reporting', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Data Engineers · No In-House Data Team Needed', valueClassName: 'text-base md:text-lg' },
    ],
    'Small business analytics is about picking the right tool and getting clean, trustworthy numbers, not buying the biggest platform.',
    'Why Small Business Analytics Is Hard',
    'Small businesses often have plenty of data but limited answers: everything is in spreadsheets, tools are either too basic or too large, and there is no one to set them up.',
    [
      { title: 'Everything’s in spreadsheets.', description: 'Numbers are scattered and handled manually, so reporting takes hours every week.' },
      { title: 'Tools that don’t fit.', description: 'Either too basic to be useful or too big and expensive for your size.' },
      { title: 'No data team.', description: 'You know the questions but don’t have someone to build the answers.' },
      { title: 'Numbers you can’t trust.', description: 'Reports do not reconcile, so decisions rely on incomplete information.' },
    ],
    'Each one is fixable with right-sized analytics: the right tools, clean data, and dashboards set up for a small business, not an enterprise.',
    'Our Data Analytics Services for Small Business',
    'Turn your data into decisions — reporting, cloud, and practical AI sized for growing businesses.',
    [
      { title: 'Data Analytics Consulting', description: 'Data strategy and reporting roadmap for small teams.', href: '/data-analytics-consulting/small-business', icon: Briefcase },
      { title: 'Cloud Migration', description: 'Affordable cloud data storage, warehouses, and pipelines.', href: '/cloud-migration/small-business', icon: Cloud },
      { title: 'AI Consulting', description: 'Practical, low-risk ways to put your data to work with AI.', href: '/ai-consulting/small-business', icon: Bot },
      { title: 'Odoo Integration', description: 'Bring CRM, inventory, and accounting data onto one platform.', href: '/odoo-integration/small-business', icon: Building2 },
      { title: 'IT Outsourcing', description: 'A dedicated team to build and maintain your reporting affordably.', href: '/it-outsourcing/small-business', icon: Users },
      { title: 'IT Consulting', description: 'Technology strategy for data-driven small businesses.', href: '/it-consulting/small-business', icon: Briefcase },
    ],
    'Why Small Businesses Choose Our Data Analytics Services',
    [
      { title: 'Right-Sized', description: 'Tools and setup that fit a small business without an enterprise-level price tag.' },
      { title: 'No Data Team Needed', description: 'We set it up, connect it, and support it for you.' },
      { title: 'Quick Wins', description: 'Useful dashboards and automated reports focused on early results rather than a year-long implementation.' },
      { title: 'Data You Can Trust', description: 'Clean numbers that reconcile, so you can decide with confidence.' },
    ],
    [
      { number: '01', title: 'Quick Discovery', description: 'We look at your data, tools, and the questions you need answered. Deliverable: right-sized plan.' },
      { number: '02', title: 'Tool & Setup Plan', description: 'We choose the right tools and software for your budget. Deliverable: tool plan and setup scope.' },
      { number: '03', title: 'Connect & Clean', description: 'We connect your sources and clean up the data. Deliverable: trustworthy data.' },
      { number: '04', title: 'Dashboards & Reports', description: 'We build simple dashboards and automate reporting. Deliverable: live dashboards.' },
      { number: '05', title: 'Train & Support', description: 'We train your team and keep it running. Deliverable: working analytics plus support.' },
    ],
    'Technologies and Platforms We Use for Small Business Analytics',
    [
      { label: 'BI / Dashboards', items: ['Power BI', 'Looker Studio', 'Metabase', 'Google Sheets'] },
      { label: 'Data Sources', items: ['QuickBooks', 'Stripe', 'Shopify', 'CRM', 'spreadsheets'] },
      { label: 'Pipelines / ELT', items: ['Fivetran', 'Airbyte', 'dbt (lightweight)'] },
      { label: 'Warehouse (when ready)', items: ['BigQuery', 'Snowflake', 'Postgres'] },
      { label: 'Languages', items: ['SQL', 'Python'] },
      { label: 'Cloud', items: ['AWS', 'Azure', 'GCP'] },
    ],
    'Questions About Data Analytics for Small Business',
    [
      {
        question: 'What does a data analytics services company do for a small business, versus consulting?',
        answer:
          'We set up and run right-sized analytics: we choose the right tools and software for your budget, connect and clean your data, build simple dashboards, automate reporting, and provide ongoing support. Consulting focuses on data strategy, what to measure, and roadmaps without building the solution; that is a separate engagement. If you want analytics set up and running without hiring a data team, this is the right service.',
      },
      {
        question: 'Which tools and software do you use for small business?',
        answer:
          'We use right-sized options: accessible BI tools such as Power BI, Looker Studio, and Metabase, connected to the sources you already use, including QuickBooks, Stripe, Shopify, your CRM, and spreadsheets. We choose tools that fit your size and budget rather than defaulting to the largest platform, and we configure them to work together reliably.',
      },
      {
        question: 'We only have spreadsheets, can you help?',
        answer:
          'Yes, that’s a common starting point. We’ll connect and clean up what’s in your spreadsheets and the tools you already use, then turn the manual reports into automated dashboards. You don’t need to reorganize everything first; we start with what you have and improve it from there.',
      },
      {
        question: 'We don’t have a data team, is that OK?',
        answer:
          'Yes. This service is designed for businesses without an in-house data team. We set up the tools, connect your sources, build the dashboards, and provide support so you can use analytics without hiring. We also train the people who will use it day to day, allowing your team to handle routine questions independently.',
      },
      {
        question: 'How much does it cost and how fast is it?',
        answer:
          'The scope is based on your budget and business size, with an emphasis on useful early results rather than a long implementation. A working dashboard can often be introduced early instead of only after months of setup. We’ll provide a right-sized plan and clear scope during the free consultation before you commit.',
      },
      {
        question: 'Can we grow into more later?',
        answer:
          'Yes. We start with a right-sized setup and add a lightweight data warehouse or more advanced analytics when they become useful, so you are not paying for enterprise infrastructure before you need it. The setup is designed to grow with your business rather than requiring replacement later.',
      },
      {
        question: 'Do you do advanced or predictive analytics?',
        answer:
          'Yes, when it is useful and appropriate for your size. We can add simple forecasting and similar capabilities on top of clean data. If a machine-learning model is the core of what you need rather than analytics on your data, that is a custom AI/ML build and a separate engagement; we will identify the appropriate path during scoping.',
      },
      {
        question: 'How do we start?',
        answer:
          'With a free data scoping consultation. Tell us your tools, your data, and the questions you need answered, and senior data engineers give you a right-sized plan and scope before you commit. We respond within one business day.',
      },
    ],
    'Get Right-Sized Analytics for Your Small Business.',
    'Tell us your tools, your data, and the questions you need answered. We’ll choose the right setup for your budget, with no data team required.',
  ),
  'healthcare-software': industryPage(
    'Data Analytics · Healthcare',
    'Data Analytics Solutions for Healthcare Industry in the USA',
    'Healthcare data is often siloed across EHRs, claims, and operational systems, and it may include PHI. Syntecho builds HIPAA-conscious data analytics for healthcare: the right tools and software, clean pipelines, and dashboards for clinical, claims, and operational data.',
    [
      'BI and dashboards on clinical, claims, and operational data',
      'The right analytics tools and software for healthcare',
      'HIPAA-conscious, PHI handled under a BAA',
    ],
    [
      { value: '50+ Healthcare Analytics Projects', valueClassName: 'text-xl md:text-2xl' },
      { value: 'HIPAA-Conscious · PHI under a BAA', valueClassName: 'text-base md:text-lg' },
      { value: 'Clinical · Claims · Operational · Population Health', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Data Engineers with Healthcare Experience', valueClassName: 'text-base md:text-lg' },
    ],
    'Healthcare analytics must account for PHI and reconcile data across EHR and claims systems to support reliable decisions.',
    'Why Healthcare Analytics Is Hard',
    'Healthcare data is complex: it is often siloed across EHRs and claims systems, it may include PHI, and the numbers do not always reconcile across systems.',
    [
      { title: 'Siloed data.', description: 'EHR, claims, billing, and operational systems are often disconnected, making reporting manual and time-consuming.' },
      { title: 'PHI across systems.', description: 'Analytics involving protected health information must account for HIPAA requirements, which generic tools may not address by default.' },
      { title: 'Numbers that don’t reconcile.', description: 'Clinical and financial data may not align, making reports harder for leaders to rely on.' },
      { title: 'No healthcare-focused data team.', description: 'Analysts without healthcare experience may underestimate the complexity of EHR, claims, and coding data.' },
    ],
    'Each issue combines data engineering with compliance requirements: connect the systems, handle PHI under the appropriate controls, and deliver reporting that reconciles.',
    'Our Healthcare Data Analytics Services',
    'Clinical, operational, and population health intelligence — plus the systems that feed it.',
    [
      { title: 'Healthcare Software Development', description: 'The clinical and operational platforms that generate your data.', href: '/healthcare-software-development', icon: HeartPulse },
      { title: 'AI Software Development', description: 'Clinical decision support, risk prediction, and intelligent triage.', href: '/ai-software-development', icon: Bot },
      { title: 'IT Consulting', description: 'Compliance-aware data strategy and analytics architecture.', href: '/it-consulting/healthcare-software', icon: Briefcase },
      { title: 'ERP for Healthcare', description: 'Unify clinical, finance, and supply data on one system.', href: '/erp/healthcare-software', icon: Building2 },
      { title: 'Web Development', description: 'Provider dashboards and reporting portals for care teams.', href: '/web-development/healthcare-software', icon: Globe },
      { title: 'IT Outsourcing', description: 'Dedicated data and healthcare engineering teams.', href: '/it-outsourcing/healthcare-software', icon: Users },
    ],
    'Why Healthcare Organizations Choose Our Data Analytics Services',
    [
      { title: 'Healthcare-Aware', description: 'Engineers who understand EHR, claims, coding, and quality measures.' },
      { title: 'HIPAA-Conscious', description: 'PHI handled under a BAA, with access controls and audit trails.' },
      { title: 'Reconciled Data', description: 'Clinical and financial numbers that agree across systems.' },
      { title: 'Full Stack', description: 'Pipelines, a warehouse, and BI, not just a dashboard layer.' },
    ],
    [
      { number: '01', title: 'Discovery & Data Audit', description: 'We map data sources (EHR/claims/operational), questions, and PHI scope. Deliverable: scope, data plan, and BAA.' },
      { number: '02', title: 'Architecture & Compliance', description: 'We design a HIPAA-conscious warehouse and data model. Deliverable: architecture and PHI controls.' },
      { number: '03', title: 'Build Pipelines & Integration', description: 'We build FHIR/HL7 feeds, ETL, and the warehouse. Deliverable: working, reconciled data.' },
      { number: '04', title: 'Dashboards & Reporting', description: 'We build clinical, claims, and operational dashboards. Deliverable: live dashboards.' },
      { number: '05', title: 'Run, Monitor & Support', description: 'We provide monitoring, data quality management, and support. Deliverable: running analytics, support, and an SLA.' },
    ],
    'Technologies and Platforms We Use for Healthcare Analytics',
    [
      { label: 'Warehouse', items: ['Snowflake', 'BigQuery', 'Redshift (HIPAA-eligible configurations)'] },
      { label: 'Pipelines / Integration', items: ['dbt', 'Airflow', 'FHIR', 'HL7', 'claims/EHR connectors'] },
      { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker'] },
      { label: 'Languages', items: ['SQL', 'Python', 'R'] },
      { label: 'Cloud / Compliance', items: ['AWS', 'Azure', 'GCP (BAA)', 'access controls', 'audit logs'] },
      { label: 'Quality / Ops', items: ['Data quality', 'testing', 'monitoring', 'observability'] },
    ],
    'Questions About Data Analytics for Healthcare',
    [
      {
        question: 'What does data analytics for healthcare mean, versus building healthcare software or consulting?',
        answer:
          'We build and run analytics on your healthcare data: BI and dashboards, pipelines, and reporting across clinical/EHR, claims, and operational systems. Building healthcare software itself, including EHR, telehealth, patient portals, and RPM products, is a different service: healthcare software development. Data strategy and advisory, including what to measure and roadmaps, fall under consulting. If you need reporting and dashboards for the data you already have, this is the right service.',
      },
      {
        question: 'Do you handle PHI and HIPAA?',
        answer:
          'Yes. We work with protected health information under a Business Associate Agreement, using HIPAA-eligible cloud configurations, access controls, and audit logs. We define the PHI scope during discovery and describe the setup as HIPAA-conscious rather than claiming certification. The specific controls are confirmed for your environment before PHI is processed.',
      },
      {
        question: 'Which data can you work with, EHR, claims, or operational?',
        answer:
          'All three, as well as population health data. We connect EHR and clinical systems, claims and billing systems, and operational platforms, then reconcile the data so clinical and financial reporting aligns. Bringing these siloed sources together into reliable reporting is a core part of healthcare analytics work.',
      },
      {
        question: 'Can you integrate with FHIR and HL7?',
        answer:
          'Yes. We build FHIR and HL7 feeds and work with EHR and claims connectors as part of the data engineering process, allowing data to flow into the warehouse without repeated exports and manual re-entry. We map the required connections during discovery.',
      },
      {
        question: 'Which tools and software do you use for healthcare?',
        answer:
          'HIPAA-eligible warehouses such as Snowflake, BigQuery, and Redshift; FHIR/HL7 integration with dbt and Airflow; and BI in Power BI, Tableau, or Looker, deployed in cloud environments covered by a BAA with access controls and audit logs. We pick the right tools for your systems and data rather than forcing a single platform.',
      },
      {
        question: 'Do you make clinical decisions or diagnoses?',
        answer:
          'No. We build analytics, dashboards, and reporting on your data; we do not make clinical decisions, diagnoses, or treatment recommendations, and our work is not a medical device. Clinical interpretation and decisions stay with your clinicians. We help make the data more reliable and accessible so your clinical team can make informed decisions.',
      },
      {
        question: 'Do you do advanced or predictive analytics?',
        answer:
          'Yes, when it is useful and appropriate for the available data, such as operational forecasting or risk stratification within an analytics workflow. If a machine-learning model is the core product rather than analytics on your data, that is a custom AI/ML build and a separate engagement. We will identify the appropriate path during scoping, and predictive analytics never replaces clinical judgment.',
      },
      {
        question: 'How do we start?',
        answer:
          'With a free data scoping consultation. Tell us your systems (EHR, claims, and operational) and the questions you need answered, and senior data engineers with healthcare experience will scope the work, the data plan, and PHI handling before you commit. We respond within one business day.',
      },
    ],
    'Get HIPAA-Conscious Analytics on Your Healthcare Data.',
    'Tell us your systems (EHR, claims, and operational) and the questions you need answered. We’ll scope the work with senior data engineers who have healthcare experience, with PHI handled under a BAA.',
  ),
  'fintech-software-development': industryPage(
    'Data Analytics · Fintech',
    'Data Analytics Solutions for Fintech Industry in the USA',
    'Fintech data is high-volume, sensitive, and subject to strict controls. Syntecho builds data analytics for fintech, including clean pipelines and dashboards for transaction, risk, regulatory, and product data.',
    [
      'BI and dashboards for transaction, risk, regulatory, and product data',
      'Financial reporting and product KPIs that reconcile to the source of truth',
      'Regulated financial data handled with PCI/SOC 2-aware controls',
    ],
    [
      { value: '50+ Fintech Analytics Projects', valueClassName: 'text-xl md:text-2xl' },
      { value: 'PCI/SOC 2-Aware · Secure Data Handling', valueClassName: 'text-base md:text-lg' },
      { value: 'Transactions · Risk · Regulatory · Product KPIs', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Data Engineers with Fintech Experience', valueClassName: 'text-base md:text-lg' },
    ],
    'Fintech analytics must reconcile to the ledger and account for regulated data to support reliable risk, financial, and regulatory reporting.',
    'Why Fintech Analytics Is Hard',
    'Fintech data is high-volume and sensitive. It must reconcile to the ledger, meet security requirements, and support timely risk and regulatory reporting.',
    [
      { title: 'High-volume transaction data.', description: 'Payments, refunds, fees, and adjustments can be difficult to reconcile across systems.' },
      { title: 'Regulated financial data.', description: 'Financial data requires access controls, encryption, auditability, and a PCI/SOC 2-aware setup.' },
      { title: 'Numbers that do not reconcile.', description: 'Analytics may disagree with the ledger or other source systems, reducing confidence in reports.' },
      { title: 'Slow risk and regulatory reporting.', description: 'Manual data pulls can delay risk, compliance, and financial reporting.' },
    ],
    'Each issue combines data engineering with security and compliance requirements: connect the systems, reconcile the data, and deliver reporting on time.',
    'Fintech Data Analytics Services',
    'Transaction, risk, and portfolio intelligence — plus the AI and systems behind it.',
    [
      { title: 'FinTech Software Development', description: 'The payment and lending platforms that generate your data.', href: '/fintech-software-development', icon: Landmark },
      { title: 'AI Software Development', description: 'Fraud detection, credit scoring, and risk modeling.', href: '/ai-software-development', icon: Bot },
      { title: 'Mobile App Development', description: 'Analytics and dashboards inside your financial apps.', href: '/mobile-app-development/fintech-software-development', icon: Smartphone },
      { title: 'IT Security Services', description: 'Protect financial data and meet regulatory and compliance demands.', href: '/it-security-services', icon: Shield },
      { title: 'Enterprise Software Development', description: 'Integrate analytics into large-scale financial systems.', href: '/enterprise-software-development', icon: Building2 },
      { title: 'Cloud Migration', description: 'Scalable data platforms and warehouses for financial workloads.', href: '/cloud-migration', icon: Cloud },
    ],
    'Why Fintech Companies Choose Syntecho',
    [
      { title: 'Fintech-Aware', description: 'Engineers who understand ledgers, payments, risk, reconciliation, and financial reporting.' },
      { title: 'Secure by Design', description: 'Regulated financial data handled under project-specific access, encryption, and audit requirements.' },
      { title: 'Reconciled Data', description: 'Analytics designed to align with the ledger and other defined sources of truth.' },
      { title: 'Full-Stack Delivery', description: 'Pipelines, a warehouse, data models, and BI, not just a dashboard layer.' },
    ],
    [
      { number: '01', title: 'Discovery & Data Audit', description: 'We map ledgers, PSPs, core systems, reporting questions, and regulated-data scope. Deliverable: scope and data plan.' },
      { number: '02', title: 'Architecture & Security', description: 'We design the warehouse, data model, access controls, and audit requirements. Deliverable: architecture and control plan.' },
      { number: '03', title: 'Build Pipelines & Reconcile', description: 'We build pipelines from ledgers, PSPs, and other systems, then implement reconciliation rules. Deliverable: connected, reconciled data.' },
      { number: '04', title: 'Dashboards & Reporting', description: 'We build transaction, risk, regulatory, and product dashboards. Deliverable: production reporting.' },
      { number: '05', title: 'Run, Monitor & Support', description: 'We provide monitoring, data quality management, and support. Deliverable: operating analytics and an agreed support plan or SLA.' },
    ],
    'Technologies and Platforms We Use for Fintech Analytics',
    [
      { label: 'Warehouse', items: ['Snowflake', 'BigQuery', 'Redshift'] },
      { label: 'Pipelines / Integration', items: ['dbt', 'Airflow', 'ledger and PSP connectors', 'Plaid', 'banking APIs'] },
      { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker'] },
      { label: 'Languages', items: ['SQL', 'Python', 'R'] },
      { label: 'Cloud / Security', items: ['AWS', 'Azure', 'GCP', 'access controls', 'encryption', 'audit logs'] },
      { label: 'Quality / Operations', items: ['Data quality', 'reconciliation', 'testing', 'monitoring', 'observability'] },
    ],
    'Questions About Data Analytics for Fintech',
    [
      {
        question: 'What does data analytics for fintech mean, compared with fintech software development or consulting?',
        answer:
          'We build and operate analytics on fintech data: pipelines, warehouses, dashboards, and reporting for transactions, risk, regulatory requirements, and product KPIs. Building payments, banking, lending, or trading systems is fintech software development, which is a separate service. Data strategy and advisory work falls under consulting.',
      },
      {
        question: 'Do you work with regulated financial data and PCI or SOC 2 requirements?',
        answer:
          'Yes. We can design analytics environments around project-specific access controls, encryption, audit logs, and other PCI/SOC 2-aware requirements. We confirm the applicable controls and data-handling scope during discovery rather than claiming blanket compliance or certification.',
      },
      {
        question: 'Which fintech data can you work with?',
        answer:
          'We work with transaction and payments data, risk and fraud signals, regulatory and financial reporting data, and product metrics such as LTV, churn, activation, and cohorts. The exact scope depends on the available systems, data quality, and reporting requirements.',
      },
      {
        question: 'Will the analytics reconcile to our ledger?',
        answer:
          'Reconciliation can be designed into the pipelines and data quality layer using the ledger and other agreed systems as sources of truth. The reconciliation rules, tolerances, exceptions, and reporting logic are defined during discovery.',
      },
      {
        question: 'Can you integrate with our ledger, PSPs, Plaid, and banking APIs?',
        answer:
          'Yes. We can build pipelines from ledgers, payment service providers, core systems, Plaid, and banking APIs. Integration scope depends on the available APIs, permissions, data contracts, and source-system limitations.',
      },
      {
        question: 'Do you build fraud and risk models?',
        answer:
          'This service covers risk and fraud reporting, dashboards, and data preparation. If a fraud model, real-time scoring system, or machine-learning detection engine is the core product, that is a separate custom AI/ML engagement.',
      },
      {
        question: 'Which tools and platforms do you use?',
        answer:
          'Typical technologies include Snowflake, BigQuery, or Redshift; dbt and Airflow for pipelines; Power BI, Tableau, or Looker for BI; and AWS, Azure, or GCP for infrastructure. The stack is selected around the existing systems, requirements, and security constraints.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free data scoping consultation. Tell us about your ledger, PSPs, core systems, reporting needs, and regulated-data requirements. Senior data engineers with fintech experience will define the proposed scope, data plan, and integration approach before you commit.',
      },
    ],
    'Get Secure Analytics for Your Fintech Data.',
    'Tell us about your ledger, PSPs, core systems, and reporting needs. We’ll scope the work with senior data engineers who have fintech experience and define the required controls for regulated financial data.',
  ),
  'real-estate-software': industryPage(
    'Data Analytics · Real Estate',
    'Data Analytics Solutions for Real Estate Industry in the USA',
    'Real estate data is often scattered across CRM, property management, accounting, and market platforms, making it difficult to see the full portfolio clearly. Syntecho builds data analytics for real estate, including clean pipelines and dashboards for portfolio, leasing, transaction, financial, and market data.',
    [
      'BI and dashboards for portfolio, leasing, and financial data',
      'Occupancy, NOI, cap rate, and deal pipeline reporting',
      'One clear view across CRM, property management, accounting, and market data',
    ],
    [
      { value: '50+ Real Estate Analytics Projects', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Portfolio · Leasing · Transactions · Market', valueClassName: 'text-base md:text-lg' },
      { value: 'NOI · Cap Rate · Occupancy · Pipeline', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Data Engineers with Real Estate Experience', valueClassName: 'text-base md:text-lg' },
    ],
    'Real estate analytics depends on leasing, financial, portfolio, and market data aligning across systems, so we connect the sources and reconcile the reporting.',
    'Why Real Estate Analytics Is Hard',
    'Real estate data often sits in separate CRM, property management, accounting, and market systems that do not automatically align.',
    [
      { title: 'Scattered systems.', description: 'CRM, property management, accounting, and market platforms may not share data consistently, making reporting manual.' },
      { title: 'No portfolio-wide view.', description: 'Asset-level data may not roll up cleanly, limiting visibility across properties, funds, or entities.' },
      { title: 'Numbers that do not reconcile.', description: 'Leasing, financial, and market data may differ across systems, reducing confidence in reports.' },
      { title: 'Outdated market context.', description: 'Comps and market data can become stale, delaying pricing, acquisition, and disposition decisions.' },
    ],
    'Each issue is a data engineering challenge: connect the systems, model the portfolio, and reconcile leasing, financial, transaction, and market data.',
    'Real Estate Data Analytics Services',
    'Valuations, market trends, and portfolio intelligence — plus the systems behind it.',
    [
      { title: 'Real Estate Software Development', description: 'The listing and property platforms that generate your data.', href: '/real-estate-software-development', icon: Building },
      { title: 'AI Software Development', description: 'Automated valuations, lead scoring, and price prediction.', href: '/ai-software-development', icon: Bot },
      { title: 'ERP for Real Estate', description: 'Unify property, finance, and operations data on one system.', href: '/erp/real-estate-software', icon: Building2 },
      { title: 'Web Development', description: 'Market dashboards and portfolio reporting portals.', href: '/web-development/real-estate-software', icon: Globe },
      { title: 'Mobile App Development', description: 'Analytics and insights inside agent and tenant apps.', href: '/mobile-app-development/real-estate-software', icon: Smartphone },
      { title: 'Custom CRM Development', description: 'Lead and deal data management for real estate teams.', href: '/custom-crm-development', icon: Users },
    ],
    'Why Real Estate Companies Choose Syntecho',
    [
      { title: 'Real Estate Experience', description: 'Engineers who understand portfolios, leasing, occupancy, NOI, cap rates, and market data.' },
      { title: 'One Portfolio View', description: 'Asset-level data organized to provide visibility across properties, funds, and entities.' },
      { title: 'Reconciled Data', description: 'Leasing, financial, transaction, and market reporting aligned across defined source systems.' },
      { title: 'Full-Stack Delivery', description: 'Pipelines, a warehouse, data models, and BI, not just a dashboard layer.' },
    ],
    [
      { number: '01', title: 'Discovery & Data Audit', description: 'We map CRM, property management, accounting, market sources, reporting questions, and portfolio structure. Deliverable: scope and data plan.' },
      { number: '02', title: 'Architecture & Modeling', description: 'We design the warehouse and portfolio, asset, leasing, and financial data models. Deliverable: architecture and data model.' },
      { number: '03', title: 'Build Pipelines & Integrations', description: 'We build pipelines from CRM, property management, accounting, and market sources. Deliverable: connected and reconciled data.' },
      { number: '04', title: 'Dashboards & Reporting', description: 'We build portfolio, leasing, financial, transaction, and market dashboards. Deliverable: production reporting.' },
      { number: '05', title: 'Run, Monitor & Support', description: 'We provide monitoring, data quality management, and support. Deliverable: operating analytics and an agreed support plan or SLA.' },
    ],
    'Technologies and Platforms We Use for Real Estate Analytics',
    [
      { label: 'Warehouse', items: ['Snowflake', 'BigQuery', 'Redshift'] },
      { label: 'Pipelines / Integration', items: ['dbt', 'Airflow', 'Fivetran', 'CRM, property management, and accounting connectors'] },
      { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker'] },
      { label: 'Real Estate Sources', items: ['MLS and market data', 'Yardi', 'AppFolio', 'MRI', 'accounting platforms', 'CRM systems'] },
      { label: 'Languages', items: ['SQL', 'Python', 'R'] },
      { label: 'Cloud / Operations', items: ['AWS', 'Azure', 'GCP', 'data quality', 'testing', 'monitoring', 'observability'] },
    ],
    'Questions About Data Analytics for Real Estate',
    [
      {
        question: 'What does data analytics for real estate mean, compared with proptech software development or consulting?',
        answer:
          'We build and operate analytics on real estate data: pipelines, warehouses, dashboards, and reporting for portfolios, leasing, transactions, financials, and market data. Building a CRM, listings platform, property management system, or other proptech product is a separate software development service. Data strategy and advisory work falls under consulting.',
      },
      {
        question: 'Do you build portfolio dashboards?',
        answer:
          'Yes. We can organize asset-level data into portfolio reporting so leadership can review performance across properties, funds, and entities. The portfolio hierarchy and roll-up logic are defined during discovery based on how the organization manages its assets.',
      },
      {
        question: 'Which real estate data can you work with?',
        answer:
          'We work with portfolio and asset performance, leasing and occupancy, transaction and deal pipeline, market and comps, and financial metrics such as NOI, cap rate, cash flow, and returns. The exact scope depends on the available systems, data quality, and reporting requirements.',
      },
      {
        question: 'Can you connect CRM, property management, and accounting systems such as Yardi, AppFolio, or MRI?',
        answer:
          'Yes. We can build pipelines from CRM, property management systems, accounting platforms, and market sources. Integration scope depends on the available APIs, exports, permissions, data contracts, and source-system limitations.',
      },
      {
        question: 'Do you provide NOI, cap rate, occupancy, and rent roll reporting?',
        answer:
          'Yes. We can build financial and operational reporting for NOI, cap rate, cash flow, returns, occupancy, and rent roll. Metric definitions, accounting treatment, portfolio structure, and reconciliation rules are confirmed during discovery.',
      },
      {
        question: 'Can you integrate market data and comparable properties?',
        answer:
          'Yes. We can combine market data and comps with internal portfolio, transaction, and financial data. The available feeds, refresh frequency, licensing terms, and data structure determine the final integration approach.',
      },
      {
        question: 'Do you build automated valuation models or predictive valuation systems?',
        answer:
          'This service covers valuation, market, and portfolio reporting on available data. If an automated valuation model or predictive valuation engine is the core product, that is a separate custom AI/ML engagement.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free data scoping consultation. Tell us about your CRM, property management, accounting, market sources, portfolio structure, and reporting needs. Senior data engineers with real estate experience will define the proposed scope, data plan, and integration approach before you commit.',
      },
    ],
    'Get One Clear View of Your Real Estate Portfolio.',
    'Tell us about your CRM, property management, accounting, market sources, and reporting needs. We’ll scope the work with senior data engineers who have real estate experience.',
  ),
  'education-software': industryPage(
    'Data Analytics · Education',
    'Data Analytics Solutions for Education Industry in the USA',
    'Education data is spread across SIS, LMS, and CRM, and student data is subject to FERPA requirements, so a clear view of enrollment and student success is hard to get. Syntecho builds FERPA-conscious data analytics for education, with clean pipelines and dashboards for enrollment, retention, and academic data.',
    [
      'BI and dashboards on enrollment, retention, and outcomes',
      'One view across SIS, LMS, and CRM',
      'FERPA-conscious handling of student data',
    ],
    [
      { value: '50+ Education Analytics Projects', valueClassName: 'text-xl md:text-2xl' },
      { value: 'FERPA-Conscious: Student Data Handling', valueClassName: 'text-base md:text-lg' },
      { value: 'Enrollment · Retention · Academic · Finance', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Data Engineers with Education Experience', valueClassName: 'text-base md:text-lg' },
    ],
    'Education analytics works best when SIS, LMS, and CRM data aligns and student data is handled with FERPA requirements in mind, so we connect the systems and reconcile the reporting.',
    'Why Education Analytics Is Hard',
    'Education data often lives in silos across SIS, LMS, CRM, and finance systems that may not align, while student data is subject to FERPA requirements.',
    [
      { title: 'Siloed systems.', description: 'SIS, LMS, and CRM don’t always communicate, so enrollment and student-success reporting remains manual.' },
      { title: 'FERPA requirements.', description: 'Student data requires careful handling that generic tools may not address by default.' },
      { title: 'Numbers that do not reconcile.', description: 'Enrollment, academic, and finance data may not align, reducing trust in reports.' },
      { title: 'Late retention signals.', description: 'Persistence and student-success data may arrive too late to act on.' },
    ],
    'Each issue is a data engineering problem with a privacy layer: connect SIS, LMS, and CRM, handle student data with FERPA requirements in mind, and reconcile the reporting.',
    'Our Education Data Analytics Services',
    'Learning outcomes, engagement, and institutional intelligence — plus the systems behind it.',
    [
      { title: 'Education Software Development', description: 'The learning and enrollment platforms that generate your data.', href: '/education-software-development', icon: GraduationCap },
      { title: 'AI Software Development', description: 'Adaptive learning, at-risk prediction, and intelligent insights.', href: '/ai-software-development', icon: Bot },
      { title: 'Mobile App Development', description: 'Analytics and progress tracking inside learning apps.', href: '/mobile-app-development/education-software', icon: Smartphone },
      { title: 'Web Development', description: 'Institutional dashboards and student reporting portals.', href: '/web-development', icon: Globe },
      { title: 'SaaS & Product Engineering', description: 'Embed analytics into multi-tenant edtech platforms.', href: '/saas-development', icon: Layers3 },
      { title: 'Custom CRM Development', description: 'Student, enrollment, and admissions data management.', href: '/custom-crm-development', icon: Users },
    ],
    'Why Institutions Choose Our Data Analytics Services for Education',
    [
      { title: 'Education-Aware', description: 'Engineers who understand SIS, LMS, enrollment, and student success.' },
      { title: 'FERPA-Conscious', description: 'Student data handled with access controls and privacy in mind.' },
      { title: 'Reconciled Data', description: 'Enrollment, academic, and finance numbers aligned across systems.' },
      { title: 'Full Stack', description: 'Pipelines, a warehouse, and BI, not just a dashboard on top.' },
    ],
    [
      { number: '01', title: 'Discovery & Data Audit', description: 'We map data sources (SIS, LMS, CRM, and finance), reporting questions, and FERPA-related requirements. Deliverable: scope and data plan.' },
      { number: '02', title: 'Architecture & Privacy', description: 'We design a FERPA-conscious warehouse and data model. Deliverable: architecture and access controls.' },
      { number: '03', title: 'Build Pipelines & Integration', description: 'We build SIS, LMS, and CRM pipelines and reconcile the data. Deliverable: reconciled data.' },
      { number: '04', title: 'Dashboards & Reporting', description: 'We build enrollment, retention, and academic dashboards. Deliverable: live dashboards.' },
      { number: '05', title: 'Run, Monitor & Support', description: 'We provide monitoring, data quality management, and support. Deliverable: running analytics plus support and an SLA.' },
    ],
    'Technologies and Platforms We Use for Education Analytics',
    [
      { label: 'Warehouse', items: ['Snowflake', 'BigQuery', 'Redshift'] },
      { label: 'Pipelines / Integration', items: ['dbt', 'Airflow', 'Fivetran', 'SIS/LMS/CRM connectors'] },
      { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker'] },
      { label: 'Sources', items: ['Banner/PeopleSoft/Workday (SIS)', 'Canvas/Blackboard (LMS)', 'Slate (CRM)'] },
      { label: 'Languages', items: ['SQL', 'Python', 'R'] },
      { label: 'Cloud / Privacy', items: ['AWS', 'Azure', 'GCP', 'access controls', 'FERPA-conscious configuration'] },
    ],
    'Questions About Data Analytics for Education',
    [
      {
        question: 'What does data analytics for education mean, versus building EdTech or consulting?',
        answer:
          'We build and run analytics on your education data: BI and dashboards, pipelines, and reporting across enrollment, retention, academic performance, and finance. Building the software itself, an LMS, an SIS, or other EdTech, is a separate build service. Data strategy and advisory work is consulting. If you need one clear, reconciled view across the systems you already run, that’s this.',
      },
      {
        question: 'Do you handle FERPA and student data?',
        answer:
          'Yes. We handle student data with FERPA in mind, using access controls, careful data handling, and privacy scoped up front in discovery. We describe our setup as FERPA-conscious rather than claiming certification, and we confirm the specifics and any data-sharing agreements for your institution before student data is processed.',
      },
      {
        question: 'Which data can you work with: enrollment, retention, or academic?',
        answer:
          'We can work with all of these, plus institutional and finance data. We connect admissions and enrollment, student success and retention, academic performance, and budget and aid data, then reconcile them so the numbers align across systems. Bringing these siloed sources together into trustworthy reporting is the core of education analytics work.',
      },
      {
        question: 'Can you connect our SIS, LMS, and CRM (Banner, Canvas, Slate)?',
        answer:
          'Yes. We build pipelines from student information systems like Banner, PeopleSoft, and Workday, learning management systems like Canvas and Blackboard, and CRMs like Slate, so data flows into the warehouse reliably instead of being exported and re-keyed. We map what needs to connect during discovery.',
      },
      {
        question: 'Do you work with both higher education and K-12?',
        answer:
          'Yes, both. For higher education, that often means admissions funnels, persistence, and institutional research reporting; for K-12 districts, it often means enrollment, academic performance, and operational dashboards. We adapt the data model and metrics to how your institution or district is structured.',
      },
      {
        question: 'Do you do retention and early-alert reporting?',
        answer:
          'Yes. We build retention, persistence, and early-alert reporting on trusted data, helping your team review signals from SIS and LMS earlier. If a predictive-retention model is the core product rather than reporting on your data, that’s a custom AI/ML build and a separate engagement; analytics does not replace advising judgment about students.',
      },
      {
        question: 'Which tools and software do you use?',
        answer:
          'We use warehouses like Snowflake, BigQuery, and Redshift; SIS/LMS/CRM integration with dbt and Airflow; and BI in Power BI, Tableau, or Looker, in the cloud with access controls and FERPA-conscious configuration. We select the right tools for your systems rather than forcing a single platform.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free data scoping consultation. Tell us your systems (SIS, LMS, CRM) and the questions you need answered, and senior data engineers with education experience will scope the work, the data plan, and FERPA-related requirements before you commit. We respond within one business day.',
      },
    ],
    'Get One Clear View of Enrollment and Student Success.',
    'Tell us your systems (SIS, LMS, CRM) and the questions you need answered. We’ll scope the work with senior data engineers who have education experience, with FERPA-related student-data requirements defined during discovery.',
  ),
  'logistics-software': industryPage(
    'Data Analytics · Logistics',
    'Data Analytics Solutions for Logistics Industry in the USA',
    'Logistics data is high-volume and scattered across TMS, WMS, and telematics, so a clear view of performance is hard to get. Syntecho builds data analytics for logistics, including clean pipelines and dashboards for fleet, warehouse, freight, and on-time performance.',
    [
      'BI and dashboards on fleet, warehouse, and freight',
      'On-time (OTIF), utilization, and freight cost reporting',
      'High-volume telematics and tracking data, in one place',
    ],
    [
      { value: '50+ Logistics Analytics Projects', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Fleet · Warehouse · Freight · SLA', valueClassName: 'text-base md:text-lg' },
      { value: 'High-Volume Telematics / IoT Data', valueClassName: 'text-base md:text-lg' },
      { value: 'Senior Data Engineers with Logistics Experience', valueClassName: 'text-base md:text-lg' },
    ],
    'Logistics analytics needs to keep up with high-volume tracking data and reconcile across TMS, WMS, and carriers to support reliable reporting.',
    'Why Logistics Analytics Is Hard',
    'Logistics data is high-volume and siloed across TMS, WMS, telematics, and carrier feeds that arrive quickly and do not always align.',
    [
      { title: 'Siloed systems.', description: 'TMS, WMS, and telematics are not always connected, making performance reporting manual and time-consuming.' },
      { title: 'High-volume data.', description: 'Telematics and tracking events can exceed what spreadsheets can handle reliably.' },
      { title: 'Numbers that don’t reconcile.', description: 'Operational, freight, and cost data may not align, reducing trust in reports.' },
      { title: 'Late visibility.', description: 'OTIF and cost problems may surface after the fact, limiting timely action.' },
    ],
    'Each one is a data engineering problem: connect the systems, handle high-volume data, and reconcile operational, freight, and cost numbers.',
    'Our Logistics Data Analytics Services',
    'Route, cost, and delivery intelligence — plus the systems and AI behind it.',
    [
      { title: 'Logistics Software Development', description: 'The fleet and freight platforms that generate your data.', href: '/logistics-software-development', icon: Truck },
      { title: 'AI Software Development', description: 'Route optimization, demand forecasting, and predictive ETAs.', href: '/ai-software-development', icon: Bot },
      { title: 'ERP for Logistics', description: 'Unify inventory, orders, and operations data on one system.', href: '/erp/logistics-software', icon: Building2 },
      { title: 'Mobile App Development', description: 'Real-time tracking and delivery data from the field.', href: '/mobile-app-development', icon: Smartphone },
      { title: 'Enterprise Software Development', description: 'Integrate analytics into large-scale supply chain systems.', href: '/enterprise-software-development', icon: Building2 },
      { title: 'Cloud Migration', description: 'Scalable data platforms for high-volume logistics workloads.', href: '/cloud-migration', icon: Cloud },
    ],
    'Why Logistics Companies Choose Our Data Analytics Services',
    [
      { title: 'Logistics-Aware', description: 'Engineers who understand TMS, WMS, telematics, and OTIF.' },
      { title: 'Built for High Volume', description: 'Pipelines that keep up with telematics and tracking events.' },
      { title: 'Reconciled Data', description: 'Operational, freight, and cost numbers that agree across systems.' },
      { title: 'Full Stack', description: 'Pipelines, warehouse, and BI, not just a dashboard on top.' },
    ],
    [
      { number: '01', title: 'Discovery & Data Audit', description: 'We map data sources (TMS/WMS/telematics/carrier), questions, and volume. Deliverable: scope and data plan.' },
      { number: '02', title: 'Architecture & Modeling', description: 'We design a warehouse and model built for high-volume data. Deliverable: architecture and model.' },
      { number: '03', title: 'Build Pipelines & Integration', description: 'We build TMS, WMS, and telematics pipelines and reconcile the data. Deliverable: reconciled data.' },
      { number: '04', title: 'Dashboards & Reporting', description: 'We build fleet, warehouse, and OTIF dashboards. Deliverable: live dashboards.' },
      { number: '05', title: 'Run, Monitor & Support', description: 'We provide monitoring, data quality management, and support. Deliverable: running analytics, support, and an SLA.' },
    ],
    'Technologies and Platforms We Use for Logistics Analytics',
    [
      { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
      { label: 'Pipelines / Streaming', items: ['dbt', 'Airflow', 'Kafka', 'event streaming (high-volume)'] },
      { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker'] },
      { label: 'Sources / Integration', items: ['TMS', 'WMS', 'telematics/IoT', 'carrier APIs', 'ERP'] },
      { label: 'Languages', items: ['SQL', 'Python', 'R'] },
      { label: 'Cloud / Ops', items: ['AWS', 'Azure', 'GCP', 'data quality', 'monitoring'] },
    ],
    'Questions About Data Analytics for Logistics',
    [
      {
        question: 'What does data analytics for logistics mean, versus building logistics software or consulting?',
        answer:
          'We build and run analytics on your logistics data: BI and dashboards, pipelines, and reporting across fleet, warehouse, freight, and cost. Building the logistics software itself, TMS, WMS, or fleet and freight systems, is logistics software development, a different service. Data strategy and advisory are consulting services. If you need one clear, reconciled view of performance across the systems you already run, that’s this.',
      },
      {
        question: 'Do you build fleet and OTIF dashboards?',
        answer:
          'Yes. We build fleet, route, and on-time (OTIF) dashboards on trusted data, so utilization, service levels, and delays are visible in one place. We design the metrics around how your operation defines them rather than a generic template, and connect the systems that feed them.',
      },
      {
        question: 'Which data can you work with, fleet, warehouse, or freight?',
        answer:
          'All of these, plus cost and telematics data. We connect fleet and route, warehouse and inventory, freight and shipment, and cost and freight-audit data, then reconcile them so operational, freight, and cost numbers agree. Bringing these siloed sources together into trustworthy reporting is the core of logistics analytics work.',
      },
      {
        question: 'Can you connect TMS, WMS, telematics, and carrier systems?',
        answer:
          'Yes. We build pipelines from TMS, WMS, telematics and IoT devices, carrier APIs, and ERP, so data flows into the warehouse reliably instead of being exported and re-keyed. We map exactly what needs to connect during discovery.',
      },
      {
        question: 'Can you handle high-volume telematics and tracking data?',
        answer:
          'Yes. We support high-volume telematics and tracking data. We build pipelines and a lakehouse designed for high-volume telematics, IoT, and tracking events, using event streaming (Kafka) and tools like Databricks, so the platform can handle data volumes that spreadsheets or a small warehouse may not support reliably. This is the big-data side of logistics analytics.',
      },
      {
        question: 'Do you do freight cost and audit analytics?',
        answer:
          'Yes. We build freight spend, cost-to-serve, and freight-audit analytics on reconciled data, so cost problems and billing discrepancies surface in reporting instead of after the fact. We tie cost data back to operations so you can see what’s driving spend.',
      },
      {
        question: 'Do you do route optimization or forecasting?',
        answer:
          'We build reporting and analytics on route, utilization, and demand. If a route-optimization engine or a demand-forecast model is the core product, that’s a custom AI/ML build and a separate engagement (ai-software-development); we’ll identify the appropriate path during scoping. For this service, we make the operational data clean, reconciled, and visible.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free data scoping consultation. Tell us about your systems (TMS, WMS, and telematics) and the questions you need answered. Senior data engineers with logistics experience will scope the work, data plan, and expected volume before you commit. We respond within one business day.',
      },
    ],
    'Get One Clear View of Your Logistics Performance.',
    'Tell us about your systems (TMS, WMS, and telematics) and the questions you need answered. We’ll scope the work with senior data engineers who have logistics experience, with an architecture designed for high-volume data.',
  ),
}
