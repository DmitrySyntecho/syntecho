import { FormConfig } from './types'

export const homeFormConfig: FormConfig = {
  id: 'home-qualification',
  title: 'Let\'s Understand Your Needs',
  description: 'A quick conversation to see if we\'re a good fit for your project',
  questions: [
    {
      id: 'company_size',
      question: 'How many people are on your team?',
      type: 'multiple-choice',
      options: ['1-10', '11-50', '51-200', '200+'],
    },
    {
      id: 'biggest_challenge',
      question: 'What\'s your biggest operational challenge right now?',
      type: 'multiple-choice',
      options: [
        'Disconnected systems causing manual work',
        'Need custom software our vendors don\'t provide',
        'Legacy systems slowing us down',
        'Team processes need more structure',
        'Need better visibility into operations',
      ],
    },
    {
      id: 'timeline',
      question: 'What\'s your timeline for solving this?',
      type: 'multiple-choice',
      options: ['Urgent (next 4 weeks)', 'This quarter', 'This year', 'Exploring options'],
    },
    {
      id: 'name',
      question: 'What\'s your name?',
      type: 'text',
      placeholder: 'Your full name',
    },
    {
      id: 'email',
      question: 'Best email to reach you?',
      type: 'email',
      placeholder: 'you@company.com',
    },
  ],
  successHeadline: 'Let\'s Talk Strategy',
  successMessage: 'Your answers help us tailor our approach. On the call, we\'ll discuss:',
  successBullets: [
    'Your current workflows and biggest bottlenecks',
    'What solutions make sense for your situation',
    'Rough scope, timeline, and investment range',
    'Next steps if we\'re a good fit',
  ],
}

export const customSoftwareFormConfig: FormConfig = {
  id: 'custom-software-qualification',
  title: 'Let\'s Define Your Requirements',
  description: 'Understanding your specific needs helps us architect the right solution',
  questions: [
    {
      id: 'main_workflow',
      question: 'What\'s the primary workflow you need to improve?',
      type: 'multiple-choice',
      options: [
        'Order to fulfillment process',
        'Approval and compliance workflows',
        'Customer or vendor portal',
        'Internal business system',
        'Reporting and visibility',
      ],
    },
    {
      id: 'integration_needs',
      question: 'Do you need this to connect with existing systems?',
      type: 'multiple-choice',
      options: [
        'Yes - ERP (NetSuite, Odoo, etc.)',
        'Yes - CRM (Salesforce, HubSpot, etc.)',
        'Yes - Accounting software',
        'Multiple integrations needed',
        'Standalone system is fine',
      ],
    },
    {
      id: 'team_size',
      question: 'How many people will use this system?',
      type: 'multiple-choice',
      options: ['5-20 users', '20-100 users', '100-500 users', '500+ users'],
    },
    {
      id: 'name',
      question: 'What\'s your name?',
      type: 'text',
      placeholder: 'Your full name',
    },
    {
      id: 'email',
      question: 'Best email to reach you?',
      type: 'email',
      placeholder: 'you@company.com',
    },
  ],
  successHeadline: 'Let\'s Design Your Solution',
  successMessage: 'We\'ll walk through your requirements and show how we approach custom software:',
  successBullets: [
    'System architecture tailored to your workflows',
    'Integration strategy with your existing tools',
    'Implementation timeline and phases',
    'Investment range and next steps',
  ],
}

export const odooFormConfig: FormConfig = {
  id: 'odoo-integration-qualification',
  title: 'Let\'s Plan Your Odoo Integration',
  description: 'Understanding what you need to connect helps us design the integration',
  questions: [
    {
      id: 'connection_type',
      question: 'What do you need to connect to Odoo?',
      type: 'multiple-choice',
      options: [
        'CRM and sales data',
        'Accounting and finance',
        'eCommerce and inventory',
        'Custom portals or applications',
        'Multiple systems',
      ],
    },
    {
      id: 'current_challenge',
      question: 'What\'s your main challenge with current systems?',
      type: 'multiple-choice',
      options: [
        'Manual data entry between systems',
        'Data inconsistency and errors',
        'Fragmented reporting',
        'Workflow delays',
        'System complexity',
      ],
    },
    {
      id: 'timeline',
      question: 'When do you need to be integrated?',
      type: 'multiple-choice',
      options: ['Next month', 'This quarter', 'This year', 'Flexible'],
    },
    {
      id: 'name',
      question: 'What\'s your name?',
      type: 'text',
      placeholder: 'Your full name',
    },
    {
      id: 'email',
      question: 'Best email to reach you?',
      type: 'email',
      placeholder: 'you@company.com',
    },
  ],
  successHeadline: 'Let\'s Connect Your Systems',
  successMessage: 'On our call, we\'ll design your Odoo integration strategy:',
  successBullets: [
    'Data flow between Odoo and your other systems',
    'Integration approach (APIs, middleware, custom)',
    'Implementation phases and timeline',
    'Cost and resource requirements',
  ],
}

export const aiAutomationFormConfig: FormConfig = {
  id: 'ai-automation-qualification',
  title: 'Let\'s Identify Automation Opportunities',
  description: 'Understanding where AI can help speeds things up and reduces manual work',
  questions: [
    {
      id: 'automation_area',
      question: 'Where do you have the most manual work?',
      type: 'multiple-choice',
      options: [
        'Data entry and processing',
        'Request routing and approvals',
        'Document handling and organization',
        'Customer support and responses',
        'Reporting and analysis',
      ],
    },
    {
      id: 'impact',
      question: 'How many hours per week are lost to this manual work?',
      type: 'multiple-choice',
      options: ['5-10 hours', '10-20 hours', '20-40 hours', '40+ hours'],
    },
    {
      id: 'existing_tools',
      question: 'Do you use specific tools this should integrate with?',
      type: 'multiple-choice',
      options: [
        'ERP system (Odoo, NetSuite)',
        'CRM (Salesforce, HubSpot)',
        'Custom applications',
        'Email and documents',
        'Mix of tools',
      ],
    },
    {
      id: 'name',
      question: 'What\'s your name?',
      type: 'text',
      placeholder: 'Your full name',
    },
    {
      id: 'email',
      question: 'Best email to reach you?',
      type: 'email',
      placeholder: 'you@company.com',
    },
  ],
  successHeadline: 'Let\'s Automate Your Workflows',
  successMessage: 'We\'ll identify where AI automation saves the most time:',
  successBullets: [
    'High-impact processes to automate first',
    'Realistic impact and time savings',
    'Integration with your existing systems',
    'Implementation approach and cost',
  ],
}

export const apiIntegrationFormConfig: FormConfig = {
  id: 'api-integration-qualification',
  title: 'Let\'s Plan Your System Integrations',
  description: 'Understanding your systems helps us design clean data connections',
  questions: [
    {
      id: 'primary_systems',
      question: 'What are your main business systems?',
      type: 'checkbox',
      options: [
        'ERP (NetSuite, Odoo, SAP)',
        'CRM (Salesforce, HubSpot)',
        'Accounting (QuickBooks, Xero)',
        'eCommerce (Shopify, WooCommerce)',
        'Custom applications',
      ],
    },
    {
      id: 'integration_priority',
      question: 'What data connection is most important?',
      type: 'multiple-choice',
      options: [
        'ERP to CRM (customer and order data)',
        'ERP to Accounting (financial data)',
        'CRM to Accounting (revenue tracking)',
        'Multiple critical connections',
        'General systems architecture',
      ],
    },
    {
      id: 'current_friction',
      question: 'What\'s the biggest data friction point?',
      type: 'multiple-choice',
      options: [
        'Manual exports between systems',
        'Data inconsistency and errors',
        'Delayed reporting and visibility',
        'Complex workflows across systems',
        'Scaling challenges',
      ],
    },
    {
      id: 'name',
      question: 'What\'s your name?',
      type: 'text',
      placeholder: 'Your full name',
    },
    {
      id: 'email',
      question: 'Best email to reach you?',
      type: 'email',
      placeholder: 'you@company.com',
    },
  ],
  successHeadline: 'Let\'s Connect Your Business Systems',
  successMessage: 'We\'ll design API integrations that work for you:',
  successBullets: [
    'Clean data flow between your systems',
    'Automated workflows across platforms',
    'Real-time reporting and visibility',
    'Implementation strategy and timeline',
  ],
}

export const softwareConsultingFormConfig: FormConfig = {
  id: 'software-consulting',
  title: 'Let\'s Assess Your Software Needs',
  description: 'Understanding your situation helps us guide the right technical direction',
  questions: [
    {
      id: 'project_stage',
      question: 'Are you planning a new project or fixing an existing one?',
      type: 'multiple-choice',
      options: [
        'Planning something new',
        'Have an existing project that needs direction',
        'Evaluating a vendor proposal',
        'Assessing technology options',
        'Project is off track and needs recovery',
      ],
    },
    {
      id: 'solution_type',
      question: 'What kind of solution are you evaluating?',
      type: 'multiple-choice',
      options: [
        'Custom software development',
        'ERP implementation (Odoo, NetSuite, SAP)',
        'System integrations and APIs',
        'Automation and AI workflow improvement',
        'Portal or dashboard project',
        'Not sure yet',
      ],
    },
    {
      id: 'team_involvement',
      question: 'Do you already have a vendor or internal team involved?',
      type: 'multiple-choice',
      options: [
        'Already have vendor proposal to review',
        'Have an internal team but want outside perspective',
        'Early stage, no team yet',
        'Multiple options to evaluate',
      ],
    },
    {
      id: 'company_size',
      question: 'How many people are on your team?',
      type: 'multiple-choice',
      options: ['1-10', '11-50', '51-200', '200+'],
    },
    {
      id: 'name',
      question: 'What\'s your name?',
      type: 'text',
      placeholder: 'Your full name',
    },
    {
      id: 'email',
      question: 'Best email to reach you?',
      type: 'email',
      placeholder: 'you@company.com',
    },
  ],
  successHeadline: 'Let\'s Get You Clarity on the Right Technical Path',
  successMessage: 'On our strategy call, we\'ll help you evaluate your options and define the right direction:',
  successBullets: [
    'Review your current systems and workflows',
    'Evaluate your specific solution options',
    'Assess vendor proposals or internal approaches',
    'Recommend the practical path forward',
    'Outline rough scope, timeline, and investment',
  ],
}

export const customApplicationFormConfig: FormConfig = {
  id: 'custom-application',
  title: 'Let\'s Understand Your Application Needs',
  description: 'Understanding your workflow helps us design the right solution',
  questions: [
    {
      id: 'application_type',
      question: 'What type of application do you need?',
      type: 'multiple-choice',
      options: [
        'Internal operations or business management app',
        'Customer, vendor, or partner portal',
        'Workflow or approval system',
        'Reporting or dashboard application',
        'Field service or mobile application',
        'Not sure yet',
      ],
    },
    {
      id: 'users',
      question: 'Who will use this application?',
      type: 'multiple-choice',
      options: [
        'Internal team only',
        'Customers/clients only',
        'Vendors/partners only',
        'Multiple groups (internal + external)',
      ],
    },
    {
      id: 'problem',
      question: 'What problem are you trying to solve?',
      type: 'text',
      placeholder: 'E.g., "Too much work in spreadsheets" or "Need better workflow control"',
    },
    {
      id: 'integrations',
      question: 'Do you need to integrate with existing systems?',
      type: 'multiple-choice',
      options: [
        'Yes (CRM, ERP, accounting, etc.)',
        'Maybe - we have several systems',
        'No - standalone application',
      ],
    },
    {
      id: 'team_size',
      question: 'How many people will use this app?',
      type: 'multiple-choice',
      options: ['1-10', '11-50', '51-200', '200+'],
    },
    {
      id: 'urgency',
      question: 'When do you need this application?',
      type: 'multiple-choice',
      options: ['ASAP (1-2 months)', 'Next quarter', 'Next 6 months', 'Planning phase'],
    },
    {
      id: 'name',
      question: 'What\'s your name?',
      type: 'text',
      placeholder: 'Your full name',
    },
    {
      id: 'email',
      question: 'Best email to reach you?',
      type: 'email',
      placeholder: 'you@company.com',
    },
  ],
  successHeadline: 'Let\'s Design Your Custom Application',
  successMessage: 'On our strategy call, we\'ll help you plan the right application for your business:',
  successBullets: [
    'Map your current workflow and pain points',
    'Define application requirements and scope',
    'Discuss integration with existing systems',
    'Outline implementation phases and timeline',
    'Review investment and resource requirements',
  ],
}
