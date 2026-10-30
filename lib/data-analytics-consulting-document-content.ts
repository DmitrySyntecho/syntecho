import { BarChart3, Bot, Briefcase, Building2, Cloud, Settings2 } from 'lucide-react';
import type { DataAnalyticsPageConfig } from '@/components/data-analytics/data-analytics-page';

const ctaLabel = 'Talk to Us About Your Data';

const chicagoTechStack = {
  title: 'Tech Stack',
  tabs: [
    { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
    { label: 'Transformation / Modeling', items: ['dbt', 'SQL', 'Python', 'Airflow', 'orchestration'] },
    { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
    { label: 'Data Science / ML', items: ['Python', 'scikit-learn', 'notebooks', 'MLflow advisory work'] },
    { label: 'Ingestion / Integration', items: ['Fivetran/Airbyte-class ELT', 'APIs', 'connectors'] },
    {
      label: 'Governance / Security',
      items: ['cataloging', 'lineage', 'access control', 'PII handling', 'SOC 2-aware practices'],
    },
  ],
};

const newYorkTechStack = {
  title: 'Tech Stack',
  tabs: [
    { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
    { label: 'Transformation / Modeling', items: ['dbt', 'SQL', 'Python', 'Airflow', 'orchestration'] },
    { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
    { label: 'Data Science / ML', items: ['Python', 'scikit-learn', 'notebooks', 'MLflow advisory work'] },
    { label: 'Ingestion / Integration', items: ['Fivetran/Airbyte-class ELT', 'APIs', 'connectors'] },
    {
      label: 'Governance / Security',
      items: ['cataloging', 'lineage', 'access control', 'PII handling', 'SOC 2-aware practices'],
    },
  ],
};

const houstonTechStack = {
  title: 'Tech Stack',
  tabs: [
    { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
    { label: 'Transformation / Modeling', items: ['dbt', 'SQL', 'Python', 'Airflow', 'orchestration'] },
    { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
    { label: 'Data Science / ML', items: ['Python', 'scikit-learn', 'notebooks', 'MLflow advisory work'] },
    { label: 'Ingestion / Integration', items: ['Fivetran/Airbyte-class ELT', 'APIs', 'connectors'] },
    {
      label: 'Governance / Security',
      items: ['cataloging', 'lineage', 'access control', 'PII handling', 'SOC 2-aware practices'],
    },
  ],
};

const clevelandTechStack = {
  title: 'Tech Stack',
  tabs: [
    { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
    { label: 'Transformation / Modeling', items: ['dbt', 'SQL', 'Python', 'Airflow', 'orchestration'] },
    { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
    { label: 'Data Science / ML', items: ['Python', 'scikit-learn', 'notebooks', 'MLflow (advisory work)'] },
    { label: 'Ingestion / Integration', items: ['Fivetran/Airbyte-class ELT', 'APIs', 'connectors'] },
    {
      label: 'Governance / Security',
      items: ['Cataloging', 'lineage', 'access control', 'PII handling', 'SOC 2-aware practices'],
    },
  ],
};

const dallasTechStack = {
  title: 'Tech Stack',
  tabs: [
    { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
    { label: 'Transformation / Modeling', items: ['dbt', 'SQL', 'Python', 'Airflow', 'orchestration'] },
    { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
    { label: 'Data Science / ML', items: ['Python', 'scikit-learn', 'notebooks', 'MLflow (advisory work)'] },
    { label: 'Ingestion / Integration', items: ['Fivetran/Airbyte-class ELT', 'APIs', 'connectors'] },
    {
      label: 'Governance / Security',
      items: ['cataloging', 'lineage', 'access control', 'PII handling', 'SOC 2-aware practices'],
    },
  ],
};

const smallBusinessTechStack = {
  title: 'Tech Stack',
  tabs: [
    { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
    { label: 'Transformation / Modeling', items: ['dbt', 'SQL', 'Python', 'Airflow', 'orchestration'] },
    { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
    { label: 'Data Science / ML', items: ['Python', 'scikit-learn', 'notebooks', 'MLflow (advisory work)'] },
    { label: 'Ingestion / Integration', items: ['Fivetran/Airbyte-class ELT', 'APIs', 'connectors'] },
    {
      label: 'Governance / Security',
      items: ['cataloging', 'lineage', 'access control', 'PII handling', 'SOC 2-aware practices'],
    },
  ],
};

const caseStudiesBlock = {
  title: 'See How We Turn Data Into Decisions',
  description:
    'Explore Syntecho case studies to see how strategy, data engineering, BI, and analytics delivery come together in real projects.',
  href: '/work',
  ctaLabel: 'View Case Studies',
} satisfies NonNullable<DataAnalyticsPageConfig['caseStudy']>;

function buildPage(config: DataAnalyticsPageConfig): DataAnalyticsPageConfig {
  return config;
}

function buildNextCityPage(config: {
  citySlug: string
  cityName: string
  regionLabel: string
  heroBadge?: string
  heroHeading?: string
  heroDescription?: string
  thirdBullet?: string
  ctaMicrocopy?: string
  trustStat1?: string
  trustStat2?: string
  trustStat4?: string
  trustSummary: string
  trustLine: string
  painTitle?: string
  painDescription?: string
  painItem4Title?: string
  painItem4Description?: string
  painFooter?: string
  servicesTitle: string
  servicesDescription: string
  differentiator1Title?: string
  differentiator1Description: string
  differentiator3Title?: string
  differentiator3Description?: string
  processStep1?: string
  processStep2?: string
  processStep5?: string
  techDataScience?: string[]
  techGovernance?: string[]
  faqIntro: string
  faqStack: string
  faqRoi: string
  faqBusinessCaseQuestion: string
  faqBusinessCaseAnswer: string
  faqWorkAnswer: string
  faqTimeline?: string
  faqFix?: string
  ctaTitle: string
  ctaDescription: string
}) {
  return buildPage({
    hero: {
      breadcrumbLabel: `Data Analytics Consulting in ${config.cityName}`,
      badge: config.heroBadge ?? `Data Analytics Consulting · ${config.cityName}`,
      heading: config.heroHeading ?? `Data Analytics Consultants in ${config.cityName}`,
      description:
        config.heroDescription ??
        `Many ${config.cityName} companies have plenty of data but still make decisions from spreadsheets and gut feel: reports nobody fully trusts, numbers that do not match, and dashboards no one uses. Syntecho is a data analytics consultancy in ${config.cityName} that helps prioritize the clearest business case first, from strategy and data engineering to BI, data science, and governance.`,
      bullets: [
        'Data strategy, engineering, and pipelines: warehouse, ELT, and modeling',
        'BI, dashboards, and data science tied to the decisions you actually make',
        config.thirdBullet ?? 'Scoped around business value: we start with the analytics work most likely to justify its cost',
      ],
      ctaLabel,
      ctaMicrocopy: config.ctaMicrocopy ?? 'Data & analytics consultants · Tool-agnostic · Advisory and build support',
      trustStats: [
        { value: config.trustStat1 ?? '50+ Data & Analytics Engagements Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: config.trustStat2 ?? 'Business-Value · Analytics Scoped Around Business Value', valueClassName: 'text-base md:text-lg' },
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
        'Most companies collect plenty of data. It works until leaders cannot trust the numbers, data sits siloed across tools, and reports look backward instead of guiding the next decision. Here is where that gap costs you.',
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
        'Strong data analytics consulting closes the gap: a warehouse, trusted metrics, and decision-focused analytics turn scattered data into decisions your team can act on, starting where the business case is clearest.',
    },
    services: {
      title: config.servicesTitle,
      description: config.servicesDescription,
      items: [
        {
          title: 'Data Analytics',
          description: 'Build reporting systems, data pipelines, dashboards, and analytics platforms for actionable business intelligence.',
          href: `/data-analytics/${config.citySlug}`,
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Turn business data into predictive models, intelligent automation, and AI-powered applications.',
          href: `/ai-software-development/${config.citySlug}`,
          icon: Bot,
        },
        {
          title: 'Cloud Migration',
          description: 'Move data platforms and analytics workloads to secure, scalable cloud infrastructure.',
          href: `/cloud-migration/${config.citySlug}`,
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Connect data solutions with large-scale applications, workflows, and business systems.',
          href: `/enterprise-software-development/${config.citySlug}`,
          icon: Building2,
        },
        {
          title: 'Software Consulting',
          description: 'Plan the architecture, integrations, and implementation approach for complex data initiatives.',
          href: `/software-consulting/${config.citySlug}`,
          icon: Settings2,
        },
        {
          title: 'IT Consulting',
          description: 'Align data programs with infrastructure, security, technology strategy, and operational requirements.',
          href: `/it-consulting/${config.citySlug}`,
          icon: Briefcase,
        },
      ],
    },
    differentiators: {
      title: 'Why Teams Bring In Syntecho',
      items: [
        {
          title: config.differentiator1Title ?? `Data & Analytics Consultants in ${config.cityName}.`,
          description: config.differentiator1Description,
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
            config.processStep1 ?? 'current data, tools, and decisions the business needs to make. Deliverable: assessment and analytics roadmap.',
        },
        {
          number: '02',
          title: 'Prioritize & Design',
          description:
            config.processStep2 ?? 'use-case prioritization by business value, data architecture, and metric definitions. Deliverable: design and prioritized backlog.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'Pipelines, models, and dashboards built in sprints. Deliverable: tested analytics increments each sprint.',
        },
        {
          number: '04',
          title: 'Validate & Enable',
          description:
            'Validate analytics against real decisions and enable the team. Deliverable: validated analytics and enablement.',
        },
        {
          number: '05',
          title: 'Support & Evolve',
          description:
            config.processStep5 ?? 'ongoing analytics, governance, and roadmap updates. Deliverable: support plan and roadmap.',
        },
      ],
    },
    techStack: {
      title: 'Tech Stack',
      tabs: [
        { label: 'Warehouse / Lakehouse', items: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'] },
        { label: 'Transformation / Modeling', items: ['dbt', 'SQL', 'Python', 'Airflow', 'orchestration'] },
        { label: 'BI / Visualization', items: ['Power BI', 'Tableau', 'Looker', 'Metabase'] },
        { label: 'Data Science / ML', items: config.techDataScience ?? ['Python', 'scikit-learn', 'notebooks', 'MLflow (advisory)'] },
        { label: 'Ingestion / Integration', items: ['Fivetran/Airbyte-class ELT', 'APIs', 'connectors'] },
        { label: 'Governance / Security', items: config.techGovernance ?? ['Cataloging', 'lineage', 'access controls', 'PII handling', 'audit logging'] },
      ],
    },
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question: 'What does data analytics consulting include, and how is it different from software development or AI integration?',
          answer: config.faqIntro,
        },
        {
          question: 'What data analytics work can you do?',
          answer:
            'Data strategy and maturity, warehouse/lakehouse and pipelines (ELT, dbt, modeling), BI and dashboards, data science and forecasting, governance and quality, and enablement.',
        },
        {
          question: 'Can you work with our existing data stack?',
          answer: config.faqStack,
        },
        {
          question: 'Do you guarantee specific results or ROI?',
          answer: config.faqRoi,
        },
        {
          question: config.faqBusinessCaseQuestion,
          answer: config.faqBusinessCaseAnswer,
        },
        {
          question: `Do you work with ${config.cityName} companies?`,
          answer: config.faqWorkAnswer,
        },
        {
          question: 'How long does an engagement take?',
          answer:
            config.faqTimeline ?? 'It is phased: an assessment and roadmap first, then sprints on pipelines, BI, and models. The timeline depends on scope and the state of your data.',
        },
        {
          question: 'Can you fix dashboards or pipelines we do not trust?',
          answer:
            config.faqFix ?? 'Yes. We audit data quality, align metric definitions, and rebuild pipelines and dashboards around the decisions they are meant to support.',
        },
      ],
    },
    finalCta: {
      title: config.ctaTitle,
      description: config.ctaDescription,
      ctaLabel,
    },
  });
}

export const dataAnalyticsConsultingCityPages = {
  chicago: buildPage({
    hero: {
      breadcrumbLabel: 'Data Analytics Consulting in Chicago',
      badge: 'Data Analytics Consultants in Chicago',
      heading: 'Data Analytics Consulting Company in Chicago',
      description:
        'Most Chicago operations have plenty of data but still make daily decisions from instinct, spreadsheet exports, and reports that do not agree across ERP, WMS, and shop-floor systems. Syntecho is a data analytics consultancy in Chicago that turns operational data into decisions through strategy, data engineering, BI, data science, and governance.',
      bullets: [
        'Data strategy, engineering, and pipelines: warehouse, ELT, and modeling',
        'BI, dashboards, and data science tied to the decisions your operations team actually makes',
        'Built for operations: analytics connected to ERP, WMS, and shop-floor systems',
      ],
      ctaLabel,
      ctaMicrocopy: 'Data & analytics consultants · Tool-agnostic · Free scoping',
      trustStats: [
        { value: '50+ Data & Analytics Engagements Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Decision-Focused · Analytics Tied to Real Decisions', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Stack · Strategy · Engineering · BI · Data Science', valueClassName: 'text-base md:text-lg' },
        { value: 'Tool-Agnostic · Snowflake · dbt · Power BI · SOC 2-Aware', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Most operations have more data than they can turn into decisions. We build the pipelines, models, and dashboards that make the numbers trustworthy enough to act on.',
    painPoints: {
      title: "Why Your Data Doesn't Drive Decisions",
      description:
        'Most companies collect plenty of data. The problem starts when leaders stop trusting the numbers, data stays siloed across tools, and reports explain the past instead of guiding the next operational decision. That gap is where analytics work becomes necessary.',
      items: [
        {
          title: 'Dashboards nobody trusts.',
          description:
            'Each system defines metrics differently, so the numbers disagree and everyone falls back on their own spreadsheet.',
        },
        {
          title: 'Data stays siloed across tools.',
          description:
            'Without a warehouse and reliable pipelines, the same figures get re-keyed across ERP, WMS, and shop-floor systems, and no version fully matches another.',
        },
        {
          title: 'Reports look backward, not forward.',
          description:
            'The analytics describe what already happened but do not support the operational decision in front of the team, so they do not change what happens next.',
        },
        {
          title: 'Analytics stalls when data is scattered.',
          description:
            'The numbers live across ERP, WMS, and shop-floor systems, so without pipelines, governance, and a roadmap, the operational picture never comes together.',
        },
      ],
      footer:
        'This is what data analytics consulting is for. A warehouse, trusted metric definitions, and decision-focused analytics turn scattered data into operational decisions your team is willing to make.',
    },
    services: {
      title: 'Our Data & Analytics Services in Chicago',
      description: 'From strategy to execution — analytics, AI, and the data platforms behind better decisions.',
      items: [
        {
          title: 'Data Analytics',
          description: 'Turn strategy into dashboards, reporting, and analytics delivery.',
          href: '/data-analytics/chicago',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Predictive models, automation, and intelligent products from your data.',
          href: '/ai-software-development/chicago',
          icon: Bot,
        },
        {
          title: 'Cloud Migration',
          description: 'Modern cloud data platforms, warehouses, and pipelines.',
          href: '/cloud-migration/chicago',
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Integrate analytics into large-scale systems and operations.',
          href: '/enterprise-software-development/chicago',
          icon: Building2,
        },
        {
          title: 'IT Consulting',
          description: 'Broader technology strategy and architecture for data-driven operations.',
          href: '/it-consulting/chicago',
          icon: Briefcase,
        },
        {
          title: 'Software Consulting',
          description: 'Architecture and technology selection for your data stack.',
          href: '/software-consulting/chicago',
          icon: Settings2,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Analytics With Syntecho',
      items: [
        {
          title: 'Data and Analytics Consultants',
          description:
            'strategy, engineering, BI, and data science under one team, so discovery starts from context instead of zero.',
        },
        {
          title: 'Decision-Focused',
          description:
            'analytics tied to the metrics and decisions that matter, not vanity dashboards that look busy and change nothing.',
        },
        {
          title: 'Operations-Connected',
          description:
            'analytics connected to ERP, WMS, and shop-floor systems, not a standalone dashboard off to the side.',
        },
        {
          title: 'Tool-Agnostic',
          description: 'the right stack for your data and team, not a one-vendor pitch presented as advice.',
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
            'current data, tools, stakeholders, operational reporting pain, decision needs, ERP/WMS/shop-floor context, governance expectations, privacy and PII boundaries, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: assessment plus analytics roadmap.',
        },
        {
          number: '02',
          title: 'Prioritize & Design',
          description:
            'use cases prioritized, data architecture designed, metric definitions agreed, and adoption needs mapped. Deliverable: solution design plus prioritized backlog.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'pipelines, models, dashboards, and documentation built in tested increments. Deliverable: tested analytics increments each sprint.',
        },
        {
          number: '04',
          title: 'Validate & Enable',
          description:
            'analytics checked against real operational decisions, data quality reviewed, and users enabled to work with the outputs. Deliverable: validated analytics plus enablement.',
        },
        {
          number: '05',
          title: 'Support & Evolve',
          description:
            'monitoring, issue handling, governance updates, roadmap planning, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: chicagoTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question:
            'What does data analytics consulting include, and how is it different from software development or AI integration?',
          answer:
            'Data analytics consulting is consulting plus hands-on data work: strategy, data engineering, BI, data science, and governance that turn data into decisions. It is different from building or customizing a software product, and it is different from embedding AI features into that product. The data science here is advisory: forecasts and models that inform decisions, not AI shipped inside your app.',
        },
        {
          question: 'What data analytics work can you do?',
          answer:
            'We cover the path from raw data to decisions: data strategy and maturity assessments, warehouse or lakehouse builds, pipelines, ELT, dbt, modeling, BI and dashboards, forecasting, predictive models, data governance, and data quality.',
        },
        {
          question: 'Can you work with our existing data stack?',
          answer:
            'Yes. We are tool-agnostic across Snowflake, BigQuery, Redshift, Databricks, dbt, Airflow, Power BI, Tableau, and Looker. We connect to what you already run, or recommend a stack that fits the job when you are starting fresh.',
        },
        {
          question: 'Do you guarantee specific results or ROI?',
          answer:
            'No. Outcomes depend on data quality, adoption, and the business decisions the analytics supports. We scope the work, advise honestly, and do not invent ROI, uplift, or accuracy percentages. Governance and privacy work follows SOC 2-aware practices, and we claim official tool-partner status only where it has been confirmed.',
        },
        {
          question: 'Do you work with Chicago companies?',
          answer:
            'Yes. We work with Chicago operations teams in manufacturing, distribution and wholesale, logistics, and operational B2B. The analytics tie to operational decisions such as inventory, throughput, and on-time delivery, and they have to stand up to security review.',
        },
        {
          question: 'How long does an engagement take?',
          answer:
            'The timeline depends on scope, data readiness, governance needs, and the state of your current stack. We start with an assessment and roadmap, then move into sprints on pipelines, BI, and models. You get a phased timeline before development begins.',
        },
        {
          question: "Can you fix dashboards or pipelines we don't trust?",
          answer:
            'Yes. We audit the data quality, agree on single metric definitions, and rebuild the pipelines and dashboards around the decisions they are supposed to support.',
        },
        {
          question: 'How do we start?',
          answer:
            'Start with a free scoping call. We review where you are with data, your stack, reporting pain, governance needs, privacy and PII boundaries, operational context, and target decisions, then send a plan and estimate before development begins.',
        },
      ],
    },
    finalCta: {
      title: 'Turn Your Data Into Decisions in Chicago',
      description:
        'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or analytics you are trying to scale. We will scope the work with analytics consultants who tie it to the operational decisions your team needs to make.',
      ctaLabel,
    },
  }),
  'new-york': buildPage({
    hero: {
      breadcrumbLabel: 'Data Analytics Consulting in New York',
      badge: 'Data Analytics Consultants in New York',
      heading: 'Data Analytics Consulting Company in New York',
      description:
        'Most New York companies have plenty of data but still make decisions from instinct, spreadsheet exports, and reports that do not agree. Syntecho is a data analytics consultancy in New York that turns data into decisions through strategy, data engineering, BI, data science, and governance.',
      bullets: [
        'Data strategy, engineering, and pipelines: warehouse, ELT, and modeling',
        'BI, dashboards, and data science tied to the decisions your team actually makes',
        'Built for finance-grade teams: governed, privacy-aware, and security-review ready',
      ],
      ctaLabel,
      ctaMicrocopy: 'Data & analytics consultants · Tool-agnostic · Free scoping',
      trustStats: [
        { value: '50+ Data & Analytics Engagements Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Decision-Focused — Analytics Tied to Real Decisions', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Stack — Strategy · Engineering · BI · Data Science', valueClassName: 'text-base md:text-lg' },
        { value: 'Tool-Agnostic — Snowflake · dbt · Power BI · SOC 2-Aware', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Most teams have more data than they can turn into decisions. We build the pipelines, models, and dashboards that make the numbers trustworthy enough to act on.',
    painPoints: {
      title: "Why Your Data Doesn't Drive Decisions",
      description:
        'Most companies collect plenty of data. The problem starts when leaders stop trusting the numbers, data stays siloed across tools, and reports explain the past instead of guiding the next decision. That gap is where analytics work becomes necessary.',
      items: [
        {
          title: 'Dashboards nobody trusts.',
          description:
            'Each tool defines metrics differently, so the numbers disagree and everyone falls back on their own spreadsheet.',
        },
        {
          title: 'Data stays siloed across tools.',
          description:
            'Without a warehouse and reliable pipelines, the same figures get re-keyed in several places and no version fully matches another.',
        },
        {
          title: 'Reports look backward, not forward.',
          description:
            'The analytics describe what already happened but do not support the decision in front of the team, so they do not change what happens next.',
        },
        {
          title: 'Analytics stalls without a roadmap.',
          description:
            'Tools get bought and models get built, but without prioritization, governance, and adoption planning, they do not become part of how the business operates.',
        },
      ],
      footer:
        'This is what data analytics consulting is for. A warehouse, trusted metric definitions, and decision-focused analytics turn scattered data into decisions your team is willing to make.',
    },
    services: {
      title: 'Our Data & Analytics Services in New York',
      description: 'From strategy to execution — analytics, AI, and the data platforms behind better decisions.',
      items: [
        {
          title: 'Data Analytics',
          description: 'Turn strategy into dashboards, reporting, and analytics delivery.',
          href: '/data-analytics/new-york',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Predictive models, automation, and intelligent products from your data.',
          href: '/ai-software-development/new-york',
          icon: Bot,
        },
        {
          title: 'Cloud Migration',
          description: 'Modern cloud data platforms, warehouses, and pipelines.',
          href: '/cloud-migration/new-york',
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Integrate analytics into large-scale systems and operations.',
          href: '/enterprise-software-development/new-york',
          icon: Building2,
        },
        {
          title: 'IT Consulting',
          description: 'Broader technology strategy and architecture for data-driven operations.',
          href: '/it-consulting/new-york',
          icon: Briefcase,
        },
        {
          title: 'Software Consulting',
          description: 'Architecture and technology selection for your data stack.',
          href: '/software-consulting/new-york',
          icon: Settings2,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Analytics With Syntecho',
      items: [
        {
          title: 'Data and Analytics Consultants',
          description:
            'strategy, engineering, BI, and data science under one team, so discovery starts from context instead of zero.',
        },
        {
          title: 'Decision-Focused',
          description:
            'analytics tied to the metrics and decisions that matter, not vanity dashboards that look busy and change nothing.',
        },
        {
          title: 'Governance-Aware',
          description:
            'trusted metric definitions, data quality, privacy and PII handling, and SOC 2-aware practices from the first sprint.',
        },
        {
          title: 'Tool-Agnostic',
          description: 'the right stack for your data and team, not a one-vendor pitch presented as advice.',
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
            'current data, tools, stakeholders, reporting pain, decision needs, governance expectations, privacy and PII boundaries, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: assessment plus analytics roadmap.',
        },
        {
          number: '02',
          title: 'Prioritize & Design',
          description:
            'use cases prioritized, data architecture designed, metric definitions agreed, and adoption needs mapped. Deliverable: solution design plus prioritized backlog.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'pipelines, models, dashboards, and documentation built in tested increments. Deliverable: tested analytics increments each sprint.',
        },
        {
          number: '04',
          title: 'Validate & Enable',
          description:
            'analytics checked against real decisions, data quality reviewed, and users enabled to work with the outputs. Deliverable: validated analytics plus enablement.',
        },
        {
          number: '05',
          title: 'Support & Evolve',
          description:
            'monitoring, issue handling, governance updates, roadmap planning, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: newYorkTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question:
            'What does data analytics consulting include, and how is it different from software development or AI integration?',
          answer:
            'Data analytics consulting is consulting plus hands-on data work: strategy, data engineering, BI, data science, and governance that turn data into decisions. It is different from building or customizing a software product, and it is different from embedding AI features into that product. The data science here is advisory: forecasts and models that inform decisions, not AI shipped inside your app.',
        },
        {
          question: 'What data analytics work can you do?',
          answer:
            'We cover the path from raw data to decisions: data strategy and maturity assessments, warehouse or lakehouse builds, pipelines, ELT, dbt, modeling, BI and dashboards, forecasting, predictive models, data governance, and data quality.',
        },
        {
          question: 'Can you work with our existing data stack?',
          answer:
            'Yes. We are tool-agnostic across Snowflake, BigQuery, Redshift, Databricks, dbt, Airflow, Power BI, Tableau, and Looker. We connect to what you already run, or recommend a stack that fits the job when you are starting fresh.',
        },
        {
          question: 'Do you guarantee specific results or ROI?',
          answer:
            'No. Outcomes depend on data quality, adoption, and the business decisions the analytics supports. We scope the work, advise honestly, and do not invent ROI, uplift, or accuracy percentages. Governance and privacy work follows SOC 2-aware practices, and we claim official tool-partner status only where it has been confirmed.',
        },
        {
          question: 'Do you work with New York companies?',
          answer:
            'Yes. We work with finance and fintech, SaaS and tech, media, and enterprise teams in New York, where the governance and privacy bar is high and analytics has to survive security review. Among data analytics consulting companies, our focus is the decision, not the dashboard count.',
        },
        {
          question: 'How long does an engagement take?',
          answer:
            'The timeline depends on scope, data readiness, governance needs, and the state of your current stack. We start with an assessment and roadmap, then move into sprints on pipelines, BI, and models. You get a phased timeline before development begins.',
        },
        {
          question: "Can you fix dashboards or pipelines we don't trust?",
          answer:
            'Yes. We audit the data quality, agree on single metric definitions, and rebuild the pipelines and dashboards around the decisions they are supposed to support.',
        },
        {
          question: 'How do we start?',
          answer:
            'Start with a free scoping call. We review where you are with data, your stack, reporting pain, governance needs, privacy and PII boundaries, and target decisions, then send a plan and estimate before development begins.',
        },
      ],
    },
    finalCta: {
      title: 'Turn Your Data Into Decisions in New York',
      description:
        'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or analytics you are trying to scale. We will scope the work with analytics consultants who tie it to the decisions your team needs to make.',
      ctaLabel,
    },
  }),
  orlando: buildNextCityPage({
    citySlug: 'orlando',
    cityName: 'Orlando',
    trustSummary:
      'Data analytics consulting for Orlando companies: strategy, data engineering, BI, and data science instead of dashboards nobody trusts. A data analytics consulting firm in Orlando that scopes analytics around business value, tool-agnostic across your stack.',
    trustLine:
      'Orlando teams run lean and cannot fund analytics work with no clear business case. As analytics consultants in Orlando, we scope the pipelines, models, and dashboards that support a clear business case.',
    servicesTitle: 'Data Strategy & Engineering Services in Orlando',
    servicesDescription:
      'Beyond data analytics consulting — the analytics, AI, cloud, enterprise, and technology services that help Orlando businesses put their data strategy into operation.',
    differentiator1Description:
      'Strategy, engineering, BI, and data science sit under one team, so the work starts from business context instead of another slide deck.',
    faqIntro:
      'Data analytics consulting is advisory work plus hands-on planning for your data: strategy, data engineering, BI, data science, and dashboards aimed at better decisions. It is not building your software product, and it is not embedding AI features into that product. Here, data science means advisory analytics like forecasts and models, not AI shipped inside your app.',
    faqStack:
      'Yes. We work across Snowflake, BigQuery, Redshift, or Databricks; dbt and Airflow; Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack for the job.',
    faqRoi:
      'No. Outcomes depend on data quality, business context, and adoption, so we scope and advise without invented percentages. Governance and privacy are handled through PII controls, access controls, and audit logging, and we do not claim official tool-partner status without confirmation.',
    faqBusinessCaseQuestion: 'How do we know analytics work will support the business case?',
    faqBusinessCaseAnswer:
      'We start where the business case is clearest: hours of manual reporting, the cost of errors, and decisions that can improve with trusted numbers. We phase and estimate before the build, then expand based on what is actually useful, without promising a savings percentage or a payback date.',
    faqWorkAnswer:
      'Yes. We work with Orlando and Central Florida teams across SaaS and product, healthcare, hospitality, and other industries, with lean teams, business-value priorities, and a security review.',
    ctaTitle: 'Turn Data Into Decisions in Orlando',
    ctaDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope the work around the clearest business case first.',
  }),
  tampa: buildNextCityPage({
    citySlug: 'tampa',
    cityName: 'Tampa',
    trustSummary:
      'Data analytics consulting for Tampa companies: strategy, data engineering, BI, and data science instead of dashboards nobody trusts. A data analytics consulting firm in Tampa that scopes analytics around business value, tool-agnostic across your stack.',
    trustLine:
      'Tampa teams run lean and cannot fund analytics work with no clear business case. As analytics consultants in Tampa, we scope the pipelines, models, and dashboards that support a clear business case.',
    servicesTitle: 'Data Analytics Consulting & Strategy Services in Tampa',
    servicesDescription:
      'Beyond data advisory — the analytics, AI, cloud, enterprise, and technology services that help Tampa businesses turn data strategy into scalable operational solutions.',
    differentiator1Description:
      'Strategy, engineering, BI, and data science sit under one team, so the work starts from business context instead of another slide deck.',
    faqIntro:
      'Data analytics consulting is advisory work plus hands-on planning for your data: strategy, data engineering, BI, data science, and dashboards aimed at better decisions. It is not building your software product, and it is not embedding AI features into that product. Here, data science means advisory analytics like forecasts and models, not AI shipped inside your app.',
    faqStack:
      'Yes. We work across Snowflake, BigQuery, Redshift, or Databricks; dbt and Airflow; Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack for the job.',
    faqRoi:
      'No. Outcomes depend on data quality, business context, and adoption, so we scope and advise without invented percentages. Governance and privacy are handled through PII controls, access controls, and audit logging, and we do not claim official tool-partner status without confirmation.',
    faqBusinessCaseQuestion: 'How do we know analytics work will support the business case?',
    faqBusinessCaseAnswer:
      'We start where the business case is clearest: hours of manual reporting, the cost of errors, and decisions that can improve with trusted numbers. We phase and estimate before the build, then expand based on what is actually useful, without promising a savings percentage or a payback date.',
    faqWorkAnswer:
      'Yes. We work with Tampa and Tampa Bay teams across SaaS and product, healthcare, hospitality, and other industries, with lean teams, business-value priorities, and a security review.',
    ctaTitle: 'Turn Data Into Decisions in Tampa',
    ctaDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope the work around the clearest business case first.',
  }),
  raleigh: buildNextCityPage({
    citySlug: 'raleigh',
    cityName: 'Raleigh',
    trustStat1: '50+ · Data & Analytics Engagements Delivered',
    trustSummary:
      'Data analytics consulting for Raleigh companies: strategy, data engineering, BI, and data science instead of dashboards nobody trusts. A data analytics consulting firm in Raleigh that scopes analytics around business value, tool-agnostic across your stack.',
    trustLine:
      'Raleigh teams run lean and cannot fund analytics work with no clear business case. As analytics consultants in Raleigh, we scope the pipelines, models, and dashboards that support a clear business case.',
    servicesTitle: 'Data Analytics Consulting & Strategy Services in Raleigh',
    servicesDescription:
      'Beyond data advisory — the analytics, AI, cloud, enterprise, and technology services that help Raleigh businesses turn data strategy into scalable operational solutions.',
    differentiator1Description:
      'Strategy, engineering, BI, and data science sit under one team, so the work starts from business context instead of another slide deck.',
    faqIntro:
      'Data analytics consulting is advisory work plus hands-on planning for your data: strategy, data engineering, BI, data science, and dashboards aimed at better decisions. It is not building your software product, and it is not embedding AI features into that product. Here, data science means advisory analytics like forecasts and models, not AI shipped inside your app.',
    faqStack:
      'Yes. We work across Snowflake, BigQuery, Redshift, or Databricks; dbt and Airflow; Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack for the job.',
    faqRoi:
      'No. Outcomes depend on data quality, business context, and adoption, so we scope and advise without invented percentages. Governance and privacy are handled through PII controls, access controls, and audit logging, and we do not claim official tool-partner status without confirmation.',
    faqBusinessCaseQuestion: 'How do we know analytics work will support the business case?',
    faqBusinessCaseAnswer:
      'We start where the business case is clearest: hours of manual reporting, the cost of errors, and decisions that can improve with trusted numbers. We phase and estimate before the build, then expand based on what is actually useful, without promising a savings percentage or a payback date.',
    faqWorkAnswer:
      'Yes. We work with Raleigh and Research Triangle teams across SaaS and product, healthcare, hospitality, and other industries, with lean teams, business-value priorities, and a security review.',
    ctaTitle: 'Turn Data Into Decisions in Raleigh',
    ctaDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope the work around the clearest business case first.',
  }),
  nashville: buildNextCityPage({
    citySlug: 'nashville',
    cityName: 'Nashville',
    heroDescription:
      'Most Nashville companies have plenty of data but still make decisions on gut and spreadsheets: reports nobody trusts, numbers that disagree, dashboards no one uses. Syntecho is a data analytics consultancy in Nashville that focuses on advisory work plus hands-on planning for your data, from strategy and data engineering to BI, data science, and governance.',
    thirdBullet:
      'Prioritized around business value: we start with the work most likely to justify its cost',
    ctaMicrocopy: 'Data & analytics consultants · Tool-agnostic',
    trustStat1: '50+ · Data & Analytics Engagements Delivered',
    trustStat2: 'Business-Case First · Analytics Prioritized by Business Value',
    trustStat4: 'Tool-Agnostic · Snowflake · dbt · Power BI · PII handling, access controls, and audit logging',
    trustSummary:
      'Data analytics consulting for Nashville companies: strategy, data engineering, BI, and data science instead of dashboards nobody trusts. A data analytics consulting firm in Nashville that prioritizes analytics around business value, tool-agnostic across your stack.',
    trustLine:
      'Nashville teams run lean and cannot fund analytics without a clear business case. As analytics consultants in Nashville, we prioritize pipelines, models, and dashboards around business value.',
    painTitle: "Why Your Data Doesn't Drive Decisions",
    painDescription:
      'Most companies collect plenty of data. It works until leaders cannot trust the numbers, data sits siloed across tools, and reports look backward instead of guiding the next decision. Here is where that gap costs you.',
    painItem4Title: 'Analytics lacks a clear business case:',
    painItem4Description:
      'Tools get bought and dashboards get built without a clear business case, so a lean team ends up funding work that may not justify its cost.',
    painFooter:
      'Proper data analytics consulting closes the gap: a warehouse, trusted metrics, and decision-focused analytics turn scattered data into decisions your team acts on, starting where the business case is clearest.',
    servicesTitle: 'Data Analytics Consulting & Strategy Services in Nashville',
    servicesDescription:
      'Beyond data advisory — the analytics, AI, cloud, enterprise, and technology services that help Nashville businesses businesses turn data strategy into scalable operational solutions.',
    differentiator1Title: 'Data & Analytics Consultants in Nashville:',
    differentiator1Description:
      'Advisory work plus hands-on planning for your data across strategy, data architecture, metric definitions, BI, data engineering, and data science.',
    differentiator3Description:
      'We prioritize analytics with a clear business case, based on hours saved and decisions improved, before the nice-to-haves.',
    processStep1:
      'Current data, tools, and the decisions the business needs to make. Deliverable: assessment and analytics roadmap.',
    processStep2:
      'Use-case prioritization by business value, data architecture, and metric definitions. Deliverable: design and prioritized backlog.',
    processStep5:
      'Ongoing analytics, governance, and roadmap. Deliverable: SLA and roadmap.',
    techDataScience: ['Python', 'scikit-learn', 'notebooks', 'MLflow (advisory)'],
    techGovernance: ['Cataloging', 'lineage', 'access controls', 'PII handling', 'audit logging'],
    faqIntro:
      'Data analytics consulting is advisory work plus hands-on planning for your data: strategy, roadmap, prioritization, data architecture, metric definitions, BI and data engineering planning, and data science. It is not building your software product, and it is not embedding AI features into that product. Here, data science means advisory analytics such as forecasts and models, not AI shipped inside your app, which are separate services.',
    faqStack:
      'Yes, we are tool-agnostic: Snowflake, BigQuery, Redshift, or Databricks; dbt and Airflow; Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack for the job.',
    faqRoi:
      'No. Outcomes depend on data quality and adoption, so we scope and advise without promising specific percentages. Governance and privacy focus on PII handling, access controls, and audit logging.',
    faqBusinessCaseQuestion: 'How do we evaluate the business case for analytics work?',
    faqBusinessCaseAnswer:
      'We start where the business case is clear: hours of manual reporting, the cost of errors in real numbers, and which decisions improve. We phase and estimate before the build, then expand based on business value, without promising a savings percentage or a payback date.',
    faqWorkAnswer:
      'Yes. We work with Nashville and Middle Tennessee teams across SaaS and product, healthcare, hospitality and tourism-tech, and other industries, with lean teams, priorities tied to business value, and a security review.',
    ctaTitle: 'Focus Analytics on Business Value, in Nashville',
    ctaDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope it around the work most likely to justify its cost.',
  }),
  'west-palm-beach': buildNextCityPage({
    citySlug: 'west-palm-beach',
    cityName: 'West Palm Beach',
    heroDescription:
      'Most West Palm Beach companies have plenty of data but still make decisions on gut and spreadsheets: reports nobody trusts, numbers that disagree, dashboards no one uses. Syntecho is a data analytics consultancy in West Palm Beach that focuses on advisory work plus hands-on planning for your data, from strategy and data engineering to BI, data science, and governance.',
    thirdBullet:
      'Prioritized around business value: we start with the work most likely to justify its cost',
    ctaMicrocopy: 'Data & analytics consultants · Tool-agnostic',
    trustStat2: 'Business-Case First · Analytics Prioritized by Business Value',
    trustStat4: 'Tool-Agnostic · Snowflake · dbt · Power BI · PII handling, access controls, and audit logging',
    trustSummary:
      'Data analytics consulting for West Palm Beach companies: strategy, data engineering, BI, and data science instead of dashboards nobody trusts. A data analytics consulting firm in West Palm Beach that prioritizes analytics around business value, tool-agnostic across your stack.',
    trustLine:
      'West Palm Beach teams run lean and cannot fund analytics without a clear business case. As analytics consultants in West Palm Beach, we prioritize pipelines, models, and dashboards around business value.',
    painTitle: "Why Your Data Doesn't Drive Decisions",
    painDescription:
      'Most companies collect plenty of data. It works until leaders cannot trust the numbers, data sits siloed across tools, and reports look backward instead of guiding the next decision. Here is where that gap costs you.',
    painItem4Title: 'Analytics lacks a clear business case:',
    painItem4Description:
      'Tools get bought and dashboards get built without a clear business case, so a lean team ends up funding work that may not justify its cost.',
    painFooter:
      'Proper data analytics consulting closes the gap: a warehouse, trusted metrics, and decision-focused analytics turn scattered data into decisions your team acts on, starting where the business case is clearest.',
    servicesTitle: 'Data Analytics Consulting & Strategy Services in West Palm Beach',
    servicesDescription:
      'Beyond data advisory — the analytics, AI, cloud, enterprise, and technology services that help West Palm Beach businesses turn data strategy into scalable operational solutions.',
    differentiator1Title: 'Data & Analytics Consultants in West Palm Beach:',
    differentiator1Description:
      'Advisory work plus hands-on planning for your data across strategy, data architecture, metric definitions, BI, data engineering, and data science.',
    differentiator3Description:
      'We prioritize analytics with a clear business case, based on hours saved and decisions improved, before the nice-to-haves.',
    processStep1:
      'Current data, tools, and the decisions the business needs to make. Deliverable: assessment and analytics roadmap.',
    processStep2:
      'Use-case prioritization by business value, data architecture, and metric definitions. Deliverable: design and prioritized backlog.',
    processStep5:
      'Ongoing analytics, governance, and roadmap. Deliverable: SLA and roadmap.',
    techDataScience: ['Python', 'scikit-learn', 'notebooks', 'MLflow (advisory)'],
    techGovernance: ['Cataloging', 'lineage', 'access controls', 'PII handling', 'audit logging'],
    faqIntro:
      'Data analytics consulting is advisory work plus hands-on planning for your data: strategy, roadmap, prioritization, data architecture, metric definitions, BI and data engineering planning, and data science. It is not building your software product, and it is not embedding AI features into that product. Here, data science means advisory analytics such as forecasts and models, not AI shipped inside your app, which are separate services.',
    faqStack:
      'Yes, we are tool-agnostic: Snowflake, BigQuery, Redshift, or Databricks; dbt and Airflow; Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack for the job.',
    faqRoi:
      'No. Outcomes depend on data quality and adoption, so we scope and advise without promising specific percentages. Governance and privacy focus on PII handling, access controls, and audit logging.',
    faqBusinessCaseQuestion: 'How do we evaluate the business case for analytics work?',
    faqBusinessCaseAnswer:
      'We start where the business case is clear: hours of manual reporting, the cost of errors in real numbers, and which decisions improve. We phase and estimate before the build, then expand based on business value, without promising a savings percentage or a payback date.',
    faqWorkAnswer:
      'Yes. We work with West Palm Beach and South Florida teams across SaaS and product, healthcare, hospitality and tourism-tech, and other industries, with lean teams, priorities tied to business value, and a security review.',
    ctaTitle: 'Focus Analytics on Business Value, in West Palm Beach',
    ctaDescription:
      'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or scaling analytics. We will scope it around the work most likely to justify its cost.',
  }),
  houston: buildPage({
    hero: {
      breadcrumbLabel: 'Data Analytics Consulting in Houston',
      badge: 'Data Analytics Consultants in Houston',
      heading: 'Data Analytics Consulting Company in Houston',
      description:
        'Most Houston operations have plenty of data but still make daily decisions from instinct, spreadsheet exports, and reports that do not agree across asset, field, and operational systems. Syntecho is a data analytics consultancy in Houston that turns operational data into decisions through strategy, data engineering, BI, data science, and governance.',
      bullets: [
        'Data strategy, engineering, and pipelines: warehouse, ELT, and modeling',
        'BI, dashboards, and data science tied to the decisions your operations team actually makes',
        'Built for asset-intensive operations: analytics connected to asset, field, and operational systems',
      ],
      ctaLabel,
      ctaMicrocopy: 'Data & analytics consultants · Tool-agnostic · Free scoping',
      trustStats: [
        { value: '50+ Data & Analytics Engagements Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Decision-Focused · Analytics Tied to Real Decisions', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Stack · Strategy · Engineering · BI · Data Science', valueClassName: 'text-base md:text-lg' },
        { value: 'Tool-Agnostic · Snowflake · dbt · Power BI · SOC 2-Aware', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Most operations have more data than they can turn into decisions. We build the pipelines, models, and dashboards that make the numbers trustworthy enough to act on.',
    painPoints: {
      title: "Why Your Data Doesn't Drive Decisions",
      description:
        'Most companies collect plenty of data. The problem starts when leaders stop trusting the numbers, data stays siloed across tools, and reports explain the past instead of guiding the next operational decision. That gap is where analytics work becomes necessary.',
      items: [
        {
          title: 'Dashboards nobody trusts.',
          description:
            'Each tool defines metrics differently, so the numbers disagree and everyone falls back on their own spreadsheet.',
        },
        {
          title: 'Data stays siloed across tools.',
          description:
            'Without a warehouse and reliable pipelines, the same figures get re-keyed across asset, field, and operational systems, and no version fully matches another.',
        },
        {
          title: 'Reports look backward, not forward.',
          description:
            'The analytics describe what already happened but do not support the operational decision in front of the team, so they do not change what happens next.',
        },
        {
          title: 'Analytics stalls when data is scattered.',
          description:
            'The numbers live across asset, field, and operational systems, so without pipelines, governance, and a roadmap, the operational picture never comes together.',
        },
      ],
      footer:
        'This is what data analytics consulting is for. A warehouse, trusted metric definitions, and decision-focused analytics turn scattered data into operational decisions your team is willing to make.',
    },
    services: {
      title: 'Our Data  Analytics Services in Houston',
      description: 'From strategy to execution — analytics, AI, and the data platforms behind better decisions.',
      items: [
        {
          title: 'Data Analytics',
          description: 'Turn strategy into dashboards, reporting, and analytics delivery.',
          href: '/data-analytics/houston',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Predictive models, automation, and intelligent products from your data.',
          href: '/ai-software-development/houston',
          icon: Bot,
        },
        {
          title: 'Cloud Migration',
          description: 'Modern cloud data platforms, warehouses, and pipelines.',
          href: '/cloud-migration/houston',
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Integrate analytics into large-scale systems and operations.',
          href: '/enterprise-software-development/houston',
          icon: Building2,
        },
        {
          title: 'IT Consulting',
          description: 'Broader technology strategy and architecture for data-driven operations.',
          href: '/it-consulting/houston',
          icon: Briefcase,
        },
        {
          title: 'Software Consulting',
          description: 'Architecture and technology selection for your data stack.',
          href: '/software-consulting/houston',
          icon: Settings2,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Analytics With Syntecho',
      items: [
        {
          title: 'Data and Analytics Consultants',
          description:
            'strategy, engineering, BI, and data science under one team, so discovery starts from context instead of zero.',
        },
        {
          title: 'Decision-Focused',
          description:
            'analytics tied to the metrics and decisions that matter, not vanity dashboards that look busy and change nothing.',
        },
        {
          title: 'Operations-Connected',
          description:
            'analytics connected to asset, field, and operational systems, not a standalone dashboard off to the side.',
        },
        {
          title: 'Tool-Agnostic',
          description: 'the right stack for your data and team, not a one-vendor pitch presented as advice.',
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
            'current data, tools, stakeholders, operational reporting pain, decision needs, asset and field-system context, governance expectations, privacy and PII boundaries, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: assessment plus analytics roadmap.',
        },
        {
          number: '02',
          title: 'Prioritize & Design',
          description:
            'use cases prioritized, data architecture designed, metric definitions agreed, and adoption needs mapped. Deliverable: solution design plus prioritized backlog.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'pipelines, models, dashboards, and documentation built in tested increments. Deliverable: tested analytics increments each sprint.',
        },
        {
          number: '04',
          title: 'Validate & Enable',
          description:
            'analytics checked against real operational decisions, data quality reviewed, and users enabled to work with the outputs. Deliverable: validated analytics plus enablement.',
        },
        {
          number: '05',
          title: 'Support & Evolve',
          description:
            'monitoring, issue handling, governance updates, roadmap planning, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: houstonTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question:
            'What does data analytics consulting include, and how is it different from software development or AI integration?',
          answer:
            'Data analytics consulting is consulting plus hands-on data work: strategy, data engineering, BI, data science, and governance that turn data into decisions. It is different from building or customizing a software product, and it is different from embedding AI features into that product. The data science here is advisory: forecasts and models that inform decisions, not AI shipped inside your app.',
        },
        {
          question: 'What data analytics work can you do?',
          answer:
            'We cover the path from raw data to decisions: data strategy and maturity assessments, warehouse or lakehouse builds, pipelines, ELT, dbt, modeling, BI and dashboards, forecasting, predictive models, data governance, and data quality.',
        },
        {
          question: 'Can you work with our existing data stack?',
          answer:
            'Yes. We are tool-agnostic across Snowflake, BigQuery, Redshift, Databricks, dbt, Airflow, Power BI, Tableau, and Looker. We connect to what you already run, or recommend a stack that fits the job when you are starting fresh.',
        },
        {
          question: 'Do you guarantee specific results or ROI?',
          answer:
            'No. Outcomes depend on data quality, adoption, and the business decisions the analytics supports. We scope the work, advise honestly, and do not invent ROI, uplift, or accuracy percentages. Governance and privacy work follows SOC 2-aware practices, and we claim official tool-partner status only where it has been confirmed.',
        },
        {
          question: 'Do you work with Houston companies?',
          answer:
            'Yes. We work with asset-intensive and field-operations teams in Houston, including energy and industrial, field services and EPC, manufacturing, and distribution. The analytics tie to operational decisions such as uptime, maintenance, and production. Among data analytics consulting companies, our focus is the decision, not the dashboard count.',
        },
        {
          question: 'How long does an engagement take?',
          answer:
            'The timeline depends on scope, data readiness, governance needs, and the state of your current stack. We start with an assessment and roadmap, then move into sprints on pipelines, BI, and models. You get a phased timeline before development begins.',
        },
        {
          question: "Can you fix dashboards or pipelines we don't trust?",
          answer:
            'Yes. We audit the data quality, agree on single metric definitions, and rebuild the pipelines and dashboards around the decisions they are supposed to support.',
        },
        {
          question: 'How do we start?',
          answer:
            'Start with a free scoping call. We review where you are with data, your stack, reporting pain, governance needs, privacy and PII boundaries, operational context, and target decisions, then send a plan and estimate before development begins.',
        },
      ],
    },
    finalCta: {
      title: 'Turn Your Data Into Decisions in Houston',
      description:
        'Tell us where you are with data: no warehouse yet, dashboards nobody trusts, or analytics you are trying to scale. We will scope the work with analytics consultants who tie it to the operational decisions your team needs to make.',
      ctaLabel,
    },
  }),
  cleveland: buildPage({
    hero: {
      breadcrumbLabel: 'Data Analytics Consulting in Cleveland',
      badge: 'Data Analytics Consultants in Cleveland',
      heading: 'Data Analytics Consulting Company in Cleveland',
      description:
        "You have plenty of data. What you do not have is one set of numbers everyone agrees on. Reports land late, two systems give two answers, and last year's dashboard sits unopened. Syntecho is a data analytics consultancy for Cleveland companies that starts with the analytics with the clearest business case, from strategy and data engineering through BI, data science, and governance.",
      bullets: [
        'Data strategy and engineering: warehouse or lakehouse, ELT pipelines, clean models underneath',
        'BI, dashboards, and data science tied to the decisions your team actually makes',
        'Scoped around payback logic, so the analytics with the clearest business case get built first',
      ],
      ctaLabel,
      ctaMicrocopy: 'Data & analytics consultants · Tool-agnostic · Free scoping',
      trustStats: [
        { value: '50+  Data & Analytics Engagements Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Payback-First · Analytics Scoped to Earn Their Cost', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Stack · Strategy · Engineering · BI · Data Science', valueClassName: 'text-base md:text-lg' },
        { value: 'Tool-Agnostic · Snowflake · dbt · Power BI · SOC 2-Aware', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Lean teams need analytics work that has a defensible business case. We scope the pipelines, models, and reporting with the clearest operational value first.',
    painPoints: {
      title: "Why Your Data Doesn't Drive Decisions",
      description:
        "Collecting data was never the hard part. The trouble starts when leadership can't agree on which number is right, when the same figures live in four systems that don't talk, and when every report describes last quarter instead of the decision in front of you. That gap is where analytics work becomes necessary for a Cleveland business.",
      items: [
        {
          title: 'Nobody trusts the dashboard.',
          description:
            'Revenue, margin, and churn get defined a little differently in each tool, so the numbers disagree and everyone quietly falls back on their own spreadsheet.',
        },
        {
          title: 'Data sits stranded across tools.',
          description:
            'With no warehouse or pipelines underneath, the same figures get exported and re-keyed by hand, and no version of the numbers survives past the meeting.',
        },
        {
          title: 'Reports look backward.',
          description:
            'Analytics explain what happened in June but say nothing about the call you have to make in August, so nothing about your decisions changes.',
        },
        {
          title: 'Analytics is not tied to a business case.',
          description:
            'A tool gets bought, a dashboard gets built, and nobody defines which decision or workflow it is supposed to improve. A lean team ends up funding work that never becomes part of daily operations.',
        },
      ],
      footer:
        'Proper data analytics consulting closes that gap. A warehouse underneath, metric definitions the whole team signs off on, and reporting built around real decisions turn scattered data into something people act on. We start where the business case is easiest to defend.',
    },
    services: {
      title: 'Our Data & Analytics Services in Cleveland',
      description: 'From strategy to execution — analytics, AI, and the data platforms behind better decisions.',
      items: [
        {
          title: 'Data Analytics',
          description: 'Turn strategy into dashboards, reporting, and analytics delivery.',
          href: '/data-analytics/cleveland',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Predictive models, automation, and intelligent products from your data.',
          href: '/ai-software-development/cleveland',
          icon: Bot,
        },
        {
          title: 'Cloud Migration',
          description: 'Modern cloud data platforms, warehouses, and pipelines.',
          href: '/cloud-migration/cleveland',
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Integrate analytics into large-scale systems and operations.',
          href: '/enterprise-software-development/cleveland',
          icon: Building2,
        },
        {
          title: 'IT Consulting',
          description: 'Broader technology strategy and architecture for data-driven operations.',
          href: '/it-consulting/cleveland',
          icon: Briefcase,
        },
        {
          title: 'Software Consulting',
          description: 'Architecture and technology selection for your data stack.',
          href: '/software-consulting/cleveland',
          icon: Settings2,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Analytics With Syntecho',
      items: [
        {
          title: 'Data and Analytics Consultants Under One Roof.',
          description:
            'Strategy, engineering, BI, and data science come from the same team, so a Cleveland project starts from context instead of a blank discovery deck.',
        },
        {
          title: 'Decision-Focused.',
          description:
            'Every metric ties back to a decision someone has to make. If a chart does not change an action, it does not stay in scope.',
        },
        {
          title: 'Scoped for Payback.',
          description:
            'We rank use cases by a business case you can defend internally: manual reporting reduced, errors avoided, and decisions improved. Nice-to-haves wait their turn.',
        },
        {
          title: 'Tool-Agnostic.',
          description:
            'The stack that fits your data and your team, not a one-vendor recommendation presented as neutral advice.',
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
            'current data, tools, stakeholders, reporting pain, decision needs, governance expectations, privacy and PII boundaries, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: assessment plus analytics roadmap.',
        },
        {
          number: '02',
          title: 'Prioritize & Design',
          description:
            'use cases prioritized by business case, data architecture designed, metric definitions agreed, and adoption needs mapped. Deliverable: solution design plus prioritized backlog.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'pipelines, models, dashboards, and documentation built in tested increments. Deliverable: tested analytics increments each sprint.',
        },
        {
          number: '04',
          title: 'Validate & Enable',
          description:
            'analytics checked against real decisions, data quality reviewed, and users enabled to work with the outputs. Deliverable: validated analytics plus enablement.',
        },
        {
          number: '05',
          title: 'Support & Evolve',
          description:
            'monitoring, issue handling, governance updates, roadmap planning, and ongoing improvement. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: clevelandTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question:
            'What does data analytics consulting include, and how is it different from software development or AI integration?',
          answer:
            'It means advising on and building your analytics capability: strategy, warehouse and pipelines, BI, and data science. Software development builds your application. AI integration puts AI features inside your product. Data science here produces forecasts and models that inform decisions, not features shipped in your app.',
        },
        {
          question: 'What data analytics work can you do?',
          answer:
            'Data strategy and maturity assessment, warehouse or lakehouse builds, ELT pipelines and dbt modeling, BI and dashboards, forecasting and predictive models, governance and data quality, and enablement so your team can run self-serve.',
        },
        {
          question: 'Can you work with our existing data stack?',
          answer:
            'Yes. We stay tool-agnostic across Snowflake, BigQuery, Redshift, and Databricks, dbt and Airflow, and Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack when there is nothing in place yet.',
        },
        {
          question: 'Do you guarantee specific results or ROI?',
          answer:
            'No. Outcomes depend on data quality, adoption, and the business decisions the analytics supports. We scope the work, advise honestly, and do not invent ROI, uplift, or accuracy percentages. Governance and privacy work follows SOC 2-aware practices, and we claim official tool-partner status only where it has been confirmed.',
        },
        {
          question: 'How do we know analytics work will pay off?',
          answer:
            'We start where the payback case is easiest to defend: hours your team loses to manual reporting, the cost of decisions made on bad numbers, and what changes once the numbers are right. You get the phasing and an estimate before anything gets built, then we expand on what the first phase actually shows.',
        },
        {
          question: 'Do you work with Cleveland companies?',
          answer:
            'Yes. Our analytics consultants work with mid-market manufacturers, healthcare providers, distributors, and B2B services firms around Cleveland, most of them lean and without a dedicated data team. Security review is part of the engagement, not an afterthought.',
        },
        {
          question: 'How long does an engagement take?',
          answer:
            'It runs in phases. Assessment and roadmap come first, then sprints on pipelines, BI, and models. Length depends on scope and the state of your data, which is exactly what the assessment tells us.',
        },
        {
          question: "Can you fix dashboards or pipelines we don't trust?",
          answer:
            'Often that is where we start. We audit data quality, agree on one definition per metric, rebuild the pipelines feeding them, and rework the reporting around decisions people actually make.',
        },
      ],
    },
    finalCta: {
      title: 'Make Analytics Pay Off in Cleveland',
      description:
        'Tell us where you stand with data: no warehouse yet, dashboards nobody trusts, or analytics you need to scale. We will scope the work and start with the clearest business case first.',
      ctaLabel,
    },
  }),
  dallas: buildPage({
    hero: {
      breadcrumbLabel: 'Data Analytics Consulting in Dallas',
      badge: 'Data Analytics Consultants in Dallas',
      heading: 'Data Analytics Consulting Company in Dallas',
      description:
        'The volume of data was never your problem. Every site reports on its own schedule, two entities define margin differently, and someone rebuilds the roll-up by hand at month end. Syntecho is a data analytics consultancy that helps Dallas companies keep analytics consistent across the operation, from strategy and data engineering through BI, data science, and governance.',
      bullets: [
        'Data strategy and engineering: warehouse or lakehouse, ELT pipelines, and data modeling underneath',
        'BI, dashboards, and data science tied to the decisions your team actually makes',
        'One metric set and one reporting layer that works across every location and entity you run',
      ],
      ctaLabel,
      ctaMicrocopy: 'Data & analytics consultants · Tool-agnostic · Free scoping',
      trustStats: [
        { value: '50+ Data & Analytics Engagements Delivered', valueClassName: 'text-xl md:text-2xl' },
        { value: 'Built to Scale · Consistent Metrics Across Locations', valueClassName: 'text-base md:text-lg' },
        { value: 'Full-Stack · Strategy · Engineering · BI · Data Science', valueClassName: 'text-base md:text-lg' },
        { value: 'Tool-Agnostic · Snowflake · dbt · Power BI · SOC 2-Aware', valueClassName: 'text-base md:text-lg' },
      ],
    },
    trustLine:
      'Opening a location should not mean inventing another reporting standard. We build the pipelines, metric definitions, and dashboards that survive the next site, entity, or brand.',
    painPoints: {
      title: "Why Your Data Doesn't Drive Decisions",
      description:
        'Collecting data was never the hard part. It stops working when leadership cannot agree on which number is right, when the same figures live in systems that never talk to each other, and when reporting lands too late to change anything. For a Dallas-Fort Worth company adding sites faster than it adds analysts, that gap gets wider every quarter.',
      items: [
        {
          title: 'Nobody trusts the dashboard.',
          description:
            'Revenue, margin, and headcount are defined slightly differently in each tool, so the numbers disagree and people quietly return to their own spreadsheets.',
        },
        {
          title: 'Data sits stranded across tools.',
          description:
            'With no warehouse or pipelines underneath, the same figures get exported and re-keyed by hand, and no version of the numbers survives past the meeting.',
        },
        {
          title: 'Reporting looks backward.',
          description:
            'Analytics explain what happened last quarter but say nothing about the decision sitting on your desk this week, so the decision gets made the old way.',
        },
        {
          title: 'Every location builds its own reporting.',
          description:
            'Each site picks its own definitions and its own spreadsheet, so nothing consolidates cleanly, and the portfolio view depends on manual work at month end.',
        },
      ],
      footer:
        'Proper data analytics consulting closes that gap. A warehouse underneath, metric definitions the whole business agrees on, and reporting built around real decisions turn scattered data into something people act on, and it stays consistent as the operation gets bigger.',
    },
    services: {
      title: 'Our Data & Analytics Services in Dallas',
      description: 'From strategy to execution — analytics, AI, and the data platforms behind better decisions.',
      items: [
        {
          title: 'Data Analytics',
          description: 'Turn strategy into dashboards, reporting, and analytics delivery.',
          href: '/data-analytics/dallas',
          icon: BarChart3,
        },
        {
          title: 'AI Software Development',
          description: 'Predictive models, automation, and intelligent products from your data.',
          href: '/ai-software-development/dallas',
          icon: Bot,
        },
        {
          title: 'Cloud Migration',
          description: 'Modern cloud data platforms, warehouses, and pipelines.',
          href: '/cloud-migration/dallas',
          icon: Cloud,
        },
        {
          title: 'Enterprise Software Development',
          description: 'Integrate analytics into large-scale systems and operations.',
          href: '/enterprise-software-development/dallas',
          icon: Building2,
        },
        {
          title: 'IT Consulting',
          description: 'Broader technology strategy and architecture for data-driven operations.',
          href: '/it-consulting/dallas',
          icon: Briefcase,
        },
        {
          title: 'Software Consulting',
          description: 'Architecture and technology selection for your data stack.',
          href: '/software-consulting/dallas',
          icon: Settings2,
        },
      ],
    },
    differentiators: {
      title: 'Why Build Your Analytics With Syntecho',
      items: [
        {
          title: 'Data and Analytics Consultants Under One Roof.',
          description:
            'Strategy, engineering, BI, and data science come from the same team, so a Dallas engagement starts from context instead of a blank discovery deck.',
        },
        {
          title: 'Decision-Focused.',
          description:
            'Every metric ties back to a decision someone has to make. If a chart does not change an action, it does not stay in scope.',
        },
        {
          title: 'Built to Scale.',
          description:
            'Shared metric definitions, reusable pipelines, and dashboards that hold their shape when you add a site, an entity, or a brand. A sixth location connects the same way the first one did.',
        },
        {
          title: 'Tool-Agnostic.',
          description:
            'The stack that fits your data and your team, not a one-vendor recommendation presented as neutral advice.',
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
            'current data, tools, stakeholders, reporting pain, decision needs, governance expectations, privacy and PII boundaries, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: assessment plus analytics roadmap.',
        },
        {
          number: '02',
          title: 'Prioritize & Design',
          description:
            'use cases prioritized, data architecture designed, metric definitions agreed across entities, and adoption needs mapped before anything gets built. Deliverable: solution design plus prioritized backlog.',
        },
        {
          number: '03',
          title: 'Build in Sprints',
          description:
            'pipelines, models, dashboards, and documentation built in tested increments. Deliverable: tested analytics increments each sprint.',
        },
        {
          number: '04',
          title: 'Validate & Enable',
          description:
            'analytics checked against real decisions, data quality reviewed, and users enabled to work with the outputs. Deliverable: validated analytics plus enablement.',
        },
        {
          number: '05',
          title: 'Support & Evolve',
          description:
            'monitoring, issue handling, governance updates, roadmap planning, and ongoing improvement as sites and entities get added. Deliverable: monitoring under the agreed SLA plus roadmap.',
        },
      ],
    },
    techStack: dallasTechStack,
    caseStudy: caseStudiesBlock,
    faq: {
      title: 'FAQ',
      items: [
        {
          question:
            'What does data analytics consulting include, and how is it different from software development or AI integration?',
          answer:
            'It means advising on and building your analytics capability: strategy, warehouse and pipelines, BI, and data science. Software development builds your application. AI integration puts AI features inside your product. Data science here produces forecasts and models that inform decisions, not features shipped in your app.',
        },
        {
          question: 'What data analytics work can you do?',
          answer:
            'Data strategy and maturity assessment, warehouse or lakehouse builds, ELT pipelines and dbt modeling, BI and dashboards, forecasting and predictive models, governance and data quality, and enablement so your team can run self-serve.',
        },
        {
          question: 'Can you work with our existing data stack?',
          answer:
            'Yes. We stay tool-agnostic across Snowflake, BigQuery, Redshift, and Databricks, dbt and Airflow, and Power BI, Tableau, or Looker. We connect to what you already run, or recommend a stack when there is nothing in place yet.',
        },
        {
          question: 'Do you guarantee specific results or ROI?',
          answer:
            'No. Outcomes depend on data quality, adoption, and the business decisions the analytics supports. We scope the work, advise honestly, and do not invent ROI, uplift, or accuracy percentages. Governance and privacy work follows SOC 2-aware practices, and we claim official tool-partner status only where it has been confirmed.',
        },
        {
          question: 'Can you make analytics consistent across our locations and entities?',
          answer:
            'Usually that is the point of the engagement. We agree on one definition per metric, build pipelines any site can be onboarded to, and design reporting that rolls up from location to entity to portfolio. The next site connects to an existing template instead of starting its own reporting from scratch.',
        },
        {
          question: 'Do you work with Dallas companies?',
          answer:
            'Yes. Our analytics consultants work with growing Dallas companies that run several sites, entities, or brands: retail and distribution, franchise groups, multi-entity services firms, and healthcare groups. Security review is part of the engagement rather than an afterthought.',
        },
        {
          question: 'How long does an engagement take?',
          answer:
            'It runs in phases. Assessment and roadmap come first, then sprints on pipelines, BI, and models. Length depends on scope and the state of your data, which is exactly what the assessment tells us.',
        },
        {
          question: "Can you fix dashboards or pipelines we don't trust?",
          answer:
            'Often that is where we start. We audit data quality, agree on one definition per metric, rebuild the pipelines feeding them, and rework the reporting around decisions people actually make.',
        },
      ],
    },
    finalCta: {
      title: 'Make Analytics Scale With Your Business in Dallas',
      description:
        "Tell us where you stand with data: no warehouse yet, dashboards nobody trusts, or reporting that won't roll up across sites. We will scope an approach that still holds after the next location opens.",
      ctaLabel,
    },
  }),
};

export const dataAnalyticsConsultingSmallBusinessPageConfig = buildPage({
  hero: {
    breadcrumbLabel: 'Data Analytics Consulting for Small Business',
    badge: 'Data Analytics Services for Small Business',
    heading: 'Small Business Data Analytics Consulting in the USA',
    description:
      'You already have data in your accounting system, your CRM, and a folder of spreadsheets. What you cannot justify is a full data team to make sense of it. Syntecho is a data analytics services company that scopes the work to fit a small business: start with the two or three reports that actually drive decisions, build them properly, and expand once the first work proves useful.',
    bullets: [
      'Data strategy and engineering: a warehouse sized to your data, ELT pipelines, and clean data models underneath',
      'BI, dashboards, and data science tied to the decisions your team actually makes',
      'Scoped to your budget and your team: start with the reports that matter, then expand when it makes sense',
    ],
    ctaLabel,
    ctaMicrocopy: 'Data & analytics consultants · Tool-agnostic · Free scoping',
    trustStats: [
      { value: '50+ Data & Analytics Engagements Delivered', valueClassName: 'text-xl md:text-2xl' },
      { value: 'Right-Sized · Scoped to a Small Team and Budget', valueClassName: 'text-base md:text-lg' },
      { value: 'Full-Stack · Strategy · Engineering · BI · Data Science', valueClassName: 'text-base md:text-lg' },
      { value: 'Tool-Agnostic · Snowflake · dbt · Power BI · SOC 2-Aware', valueClassName: 'text-base md:text-lg' },
    ],
  },
  trustLine:
    'A small business usually does not need a large analytics platform first. It needs a handful of numbers it can trust on Monday morning, with pipelines underneath that keep them right without anyone babysitting a spreadsheet.',
  painPoints: {
    title: "Why Your Data Doesn't Drive Decisions",
    description:
      'Collecting data was never the hard part. It stops working when nobody agrees on which number is correct, when the same figures live in three tools that never talk to each other, and when the report lands after the decision has already been made. With no analyst on staff, that gap can sit there for years.',
    items: [
      {
        title: 'Nobody trusts the numbers.',
        description:
          'Revenue and margin get calculated slightly differently in each tool, so two reports disagree and the argument replaces the decision.',
      },
      {
        title: 'Everything is re-keyed by hand.',
        description:
          'With no warehouse or pipelines underneath, one person exports, pastes, and reconciles the same figures every month, and the whole thing stalls the week they take off.',
      },
      {
        title: 'Reporting looks backward.',
        description:
          'Analytics explain last quarter but say nothing about the order, the hire, or the price change sitting in front of you this week.',
      },
      {
        title: 'The quotes do not fit.',
        description:
          'Data analytics services companies often scope a platform and the team to run it, so a small business reads the number, closes the tab, and goes back to doing the reporting by hand.',
      },
    ],
    footer:
      'Right-sized analytics closes that gap. A modest warehouse, a few metric definitions everyone agrees on, and the dashboards that replace the most manual work turn scattered data into decisions a small team can act on, without building anything you will not use.',
  },
  services: {
    title: 'Data & Analytics for Small Businesses',
    description: 'From data strategy to action — reporting, cloud, and practical AI sized for growing businesses.',
    items: [
      {
        title: 'Data Analytics',
        description: 'Turn strategy into clear dashboards and decision-ready reporting.',
        href: '/data-analytics/small-business',
        icon: BarChart3,
      },
      {
        title: 'AI Consulting',
        description: 'Practical, low-risk ways to put your data to work with AI.',
        href: '/ai-consulting/small-business',
        icon: Briefcase,
      },
      {
        title: 'Cloud Migration',
        description: 'Affordable cloud data storage, warehouses, and pipelines.',
        href: '/cloud-migration/small-business',
        icon: Cloud,
      },
      {
        title: 'Odoo Integration',
        description: 'Bring CRM, inventory, and accounting data onto one platform.',
        href: '/odoo-integration/small-business',
        icon: Settings2,
      },
      {
        title: 'IT Outsourcing',
        description: 'A dedicated team to build and maintain your reporting affordably.',
        href: '/it-outsourcing/small-business',
        icon: Briefcase,
      },
      {
        title: 'IT Support',
        description: 'Ongoing technical support to keep your data systems running.',
        href: '/it-support/small-business',
        icon: Settings2,
      },
    ],
  },
  differentiators: {
    title: 'Why Build Your Analytics With Syntecho',
    items: [
      {
        title: 'One Data and Analytics Company for All of It.',
        description:
          'Strategy, engineering, BI, and data science come from the same team, so nothing gets handed between vendors and nothing gets scoped twice.',
      },
      {
        title: 'Decision-Focused.',
        description:
          'Every metric ties back to a decision someone has to make. If a chart does not change an action, it does not stay in scope.',
      },
      {
        title: 'Right-Sized.',
        description:
          'We build what you need now on foundations that can support more later, rather than a platform you spend years growing into.',
      },
      {
        title: 'Tool-Agnostic.',
        description: 'The stack that fits your data and your team, including the tools you are already paying for.',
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
          'current data, tools, reporting pain, decision needs, governance expectations, privacy and PII boundaries, and applicable requirements audit. The engagement begins with a free scoping call. Deliverable: assessment plus analytics roadmap.',
      },
      {
        number: '02',
        title: 'Prioritize & Design',
        description:
          'the highest-impact report goes first, then the data architecture is sized around it and metric definitions are written down. Deliverable: solution design plus prioritized backlog.',
      },
      {
        number: '03',
        title: 'Build in Sprints',
        description:
          'pipelines, models, dashboards, and documentation built in tested increments. Deliverable: tested analytics increments each sprint.',
      },
      {
        number: '04',
        title: 'Validate & Enable',
        description:
          'analytics checked against real decisions, data quality reviewed, and users enabled to work with the outputs. Deliverable: validated analytics plus enablement.',
      },
      {
        number: '05',
        title: 'Support & Evolve',
        description:
          'monitoring, issue handling, governance updates, roadmap planning, and ongoing improvement at the pace the business justifies. Deliverable: monitoring under the agreed SLA plus roadmap.',
      },
    ],
  },
  techStack: smallBusinessTechStack,
  caseStudy: caseStudiesBlock,
  faq: {
    title: 'FAQ',
    items: [
      {
        question:
          'What does data analytics consulting include, and how is it different from software development or AI integration?',
        answer:
          'It means advising on and building your analytics capability: strategy, warehouse and pipelines, BI, and data science. Software development builds your application. AI integration puts AI features inside your product. Data science here produces forecasts and models that inform decisions, not features shipped in your app.',
      },
      {
        question: 'What data analytics work can you do?',
        answer:
          'Data strategy and maturity assessment, warehouse builds, ELT pipelines and dbt modeling, BI and dashboards, forecasting and predictive models, governance and data quality, and enablement so your team can answer its own questions.',
      },
      {
        question: 'Can you work with our existing data stack?',
        answer:
          "Yes. Some data and analytics companies only work inside one vendor's stack. We connect to what you already run, whether that is Power BI, Looker Studio, a warehouse, or a pile of spreadsheets and SaaS exports, and we recommend a stack only when there is nothing usable in place.",
      },
      {
        question: 'Do you guarantee specific results or ROI?',
        answer:
          'No. Outcomes depend on data quality, adoption, and the business decisions the analytics supports. We scope the work, advise honestly, and do not invent ROI, uplift, growth, or accuracy percentages. Governance and privacy work follows SOC 2-aware practices, and we claim official tool-partner status only where it has been confirmed.',
      },
      {
        question: 'Is data analytics worth it for a small business?',
        answer:
          'Yes, when it is right-sized. Analytics consulting for small business goes wrong when someone scopes a platform and a data team for a company that needs three reliable reports. We start with the reporting that creates the most manual work or errors, size the warehouse to your actual data, and stop there until the next piece is worth it.',
      },
      {
        question: 'How much does it cost, and how fast?',
        answer:
          'It runs in phases, so the first number you see covers one high-impact report or dashboard with a defined scope, not an open-ended program. We estimate that phase before starting and expand only when you decide the next piece is worth building. Anyone publishing a fixed price before seeing your data is guessing.',
      },
      {
        question: 'How long does an engagement take?',
        answer:
          'Assessment and roadmap come first, then sprints on pipelines, BI, and models. Length depends on scope and the state of your data, which is exactly what the assessment tells us.',
      },
      {
        question: "Can you fix dashboards or pipelines we don't trust?",
        answer:
          'Often that is where we start. We audit data quality, agree on one definition per metric, rebuild the pipelines feeding them, and rework the reporting around decisions people actually make.',
      },
    ],
  },
  finalCta: {
    title: 'Make Your Data Useful, Right-Sized for Small Business',
    description:
      'Tell us which report or task eats the most time every month. We will scope a fix that fits the budget you actually have, starting with the task that creates the most work.',
    ctaLabel,
  },
});

export const dataAnalyticsConsultingSmallBusinessFaqs = dataAnalyticsConsultingSmallBusinessPageConfig.faq.items;
