/**
 * Estimator Scoring System
 * Calculates project complexity based on estimator responses
 */

export type ComplexityLevel = 'low' | 'medium' | 'high' | 'enterprise'

export interface EstimatorScore {
  total: number
  complexity: ComplexityLevel
  breakdown: {
    projectType: number
    companySize: number
    features: number
    timeline: number
    budget: number
    integrations: number
  }
}

// Project Type Score Mapping
const PROJECT_TYPE_SCORES: Record<string, number> = {
  'Custom Web Application': 3,
  'SaaS Platform': 5,
  'Internal Business Tool': 2,
  'Customer Portal': 3,
  'Mobile App': 4,
  'Not sure yet': 2,
}

// Company Size Score Mapping
const COMPANY_SIZE_SCORES: Record<string, number> = {
  '1-10': 1,
  '11-50': 2,
  '51-200': 4,
  '200+': 6,
}

// Feature Score Mapping (multi-select)
const FEATURE_SCORES: Record<string, number> = {
  'User Authentication': 1,
  'Payment Processing': 2,
  'Real-time Data Sync': 2,
  'Advanced Reporting': 2,
  'Mobile Responsiveness': 3,
  'Multi-tenant System': 4,
  'API Integrations': 2,
  'Custom Workflows': 3,
}

// Timeline Score Mapping
const TIMELINE_SCORES: Record<string, number> = {
  'ASAP (1-3 months)': 4,
  'Next quarter (3-6 months)': 3,
  'Next 6+ months': 2,
  'Flexible': 1,
}

// Budget Score Mapping
const BUDGET_SCORES: Record<string, number> = {
  '$25K-$50K': 1,
  '$50K-$100K': 2,
  '$100K-$250K': 3,
  '$250K+': 5,
  'Not sure yet': 2,
}

// Integration Score Mapping (multi-select)
const INTEGRATION_SCORES: Record<string, number> = {
  'CRM (Salesforce, HubSpot)': 1,
  'ERP (Odoo, NetSuite)': 2,
  'Accounting (QuickBooks, Xero)': 1,
  'Payment Gateway (Stripe, PayPal)': 1,
  'Email/Communication': 1,
  'Analytics Tools': 1,
  'Cloud Storage': 1,
  'Custom APIs': 2,
}

/**
 * Calculate project complexity score from estimator responses
 */
export function calculateEstimatorScore(data: {
  projectType?: string
  companySize?: string
  featuresRequired?: string[]
  timeline?: string
  budgetRange?: string
  integrationsNeeded?: string[]
}): EstimatorScore {
  const breakdown = {
    projectType: PROJECT_TYPE_SCORES[data.projectType || 'Not sure yet'] || 2,
    companySize: COMPANY_SIZE_SCORES[data.companySize || '1-10'] || 1,
    features: (data.featuresRequired || []).reduce((sum, feature) => sum + (FEATURE_SCORES[feature] || 0), 0),
    timeline: TIMELINE_SCORES[data.timeline || 'Flexible'] || 1,
    budget: BUDGET_SCORES[data.budgetRange || 'Not sure yet'] || 2,
    integrations: (data.integrationsNeeded || []).reduce((sum, integration) => sum + (INTEGRATION_SCORES[integration] || 0), 0),
  }

  const total = breakdown.projectType + breakdown.companySize + breakdown.features + breakdown.timeline + breakdown.budget + breakdown.integrations

  // Determine complexity level based on score ranges
  let complexity: ComplexityLevel = 'low'
  if (total >= 19) {
    complexity = 'enterprise'
  } else if (total >= 13) {
    complexity = 'high'
  } else if (total >= 7) {
    complexity = 'medium'
  }

  return {
    total,
    complexity,
    breakdown,
  }
}

/**
 * Get display label for complexity level
 */
export function getComplexityLabel(complexity: ComplexityLevel): string {
  const labels: Record<ComplexityLevel, string> = {
    low: 'Low Complexity',
    medium: 'Medium Complexity',
    high: 'High Complexity',
    enterprise: 'Enterprise Complexity',
  }
  return labels[complexity]
}

/**
 * Get estimated budget range for complexity level
 */
export function getBudgetEstimate(complexity: ComplexityLevel): { min: number; max: number; label: string } {
  const estimates: Record<ComplexityLevel, { min: number; max: number; label: string }> = {
    low: { min: 15000, max: 40000, label: '$15K - $40K' },
    medium: { min: 40000, max: 90000, label: '$40K - $90K' },
    high: { min: 90000, max: 200000, label: '$90K - $200K' },
    enterprise: { min: 200000, max: 500000, label: '$200K - $500K+' },
  }
  return estimates[complexity]
}

/**
 * Get estimated timeline in weeks for complexity level
 */
export function getTimelineEstimate(complexity: ComplexityLevel): { min: number; max: number; label: string } {
  const estimates: Record<ComplexityLevel, { min: number; max: number; label: string }> = {
    low: { min: 4, max: 8, label: '4-8 weeks' },
    medium: { min: 8, max: 16, label: '8-16 weeks' },
    high: { min: 16, max: 24, label: '4-6 months' },
    enterprise: { min: 24, max: 52, label: '6-12 months' },
  }
  return estimates[complexity]
}

/**
 * Get pricing factors breakdown that affects the estimate
 */
export function getPricingFactorsBreakdown(): Array<{
  factor: string
  description: string
}> {
  return [
    {
      factor: 'System Integrations',
      description: 'Connects your software to existing tools (CRM, ERP, payment gateways, analytics)',
    },
    {
      factor: 'Workflow Automation',
      description: 'Automates business processes, reducing manual work and improving consistency',
    },
    {
      factor: 'Scalability Requirements',
      description: 'Architecture designed to handle future growth in users and data volume',
    },
    {
      factor: 'Development Timeline',
      description: 'Longer timelines allow for thorough planning, testing, and optimization',
    },
  ]
}
