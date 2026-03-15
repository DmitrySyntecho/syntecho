import { FormData } from './form-configs/types'

export type LeadScoreCategory = 'low' | 'medium' | 'high' | 'enterprise'

export interface LeadScore {
  total: number
  category: LeadScoreCategory
  projectRange: {
    min: number
    max: number
  }
  breakdown: {
    companySize: number
    complexity: number
    timeline: number
    integrations: number
    userCount: number
  }
}

// Scoring weights for different form fields
const COMPANY_SIZE_SCORES: { [key: string]: number } = {
  '1-10': 10,
  '11-50': 25,
  '51-200': 40,
  '200+': 60,
}

const TIMELINE_SCORES: { [key: string]: number } = {
  'Urgent (next 4 weeks)': 30,
  'ASAP (1-2 months)': 30,
  'ASAP (1-3 months)': 25,
  'Next month': 25,
  'This quarter': 20,
  'Next quarter': 15,
  'This year': 10,
  'Next 6 months': 10,
  'Flexible': 5,
  'Exploring options': 5,
  'Planning phase': 5,
}

const USER_COUNT_SCORES: { [key: string]: number } = {
  '5-20 users': 10,
  '20-100 users': 20,
  '100-500 users': 35,
  '500+ users': 50,
  '1-50': 10,
  '51-200': 20,
  '201-1,000': 35,
  '1,000+': 50,
}

const INTEGRATION_COMPLEXITY_SCORES: { [key: string]: number } = {
  'Yes - ERP (NetSuite, Odoo, etc.)': 25,
  'Yes - CRM (Salesforce, HubSpot, etc.)': 20,
  'Yes - Accounting software': 15,
  'Multiple integrations needed': 35,
  'Standalone system is fine': 5,
  'Yes (CRM, ERP, accounting, etc.)': 30,
  'Maybe - we have several systems': 20,
  'No - standalone application': 5,
}

const CHALLENGE_COMPLEXITY_SCORES: { [key: string]: number } = {
  'Disconnected systems causing manual work': 25,
  'Need custom software our vendors don\'t provide': 30,
  'Legacy systems slowing us down': 35,
  'Team processes need more structure': 15,
  'Need better visibility into operations': 20,
  'Manual data entry between systems': 20,
  'Data inconsistency and errors': 25,
  'Fragmented reporting': 15,
  'Workflow delays': 20,
  'System complexity': 30,
}

const HOURS_LOST_SCORES: { [key: string]: number } = {
  '5-10 hours': 10,
  '10-20 hours': 20,
  '20-40 hours': 30,
  '40+ hours': 45,
}

// Project stage complexity scores
const PROJECT_STAGE_SCORES: { [key: string]: number } = {
  'Planning something new': 20,
  'Have an existing project that needs direction': 25,
  'Evaluating a vendor proposal': 15,
  'Assessing technology options': 15,
  'Project is off track and needs recovery': 35,
}

// Application type complexity scores
const APPLICATION_TYPE_SCORES: { [key: string]: number } = {
  'Internal operations or business management app': 25,
  'Customer, vendor, or partner portal': 30,
  'Workflow or approval system': 20,
  'Reporting or dashboard application': 15,
  'Field service or mobile application': 35,
  'Not sure yet': 10,
}

// Portal type complexity scores
const PORTAL_TYPE_SCORES: { [key: string]: number } = {
  'Client portal for customer self-service': 25,
  'Vendor or partner portal for collaboration': 30,
  'Employee portal for internal workflows': 20,
  'Operational management portal': 35,
  'Multi-user portal (internal + external)': 40,
  'Not sure yet': 10,
}

// Calculate project range based on score
function calculateProjectRange(score: number): { min: number; max: number } {
  if (score >= 120) {
    // Enterprise
    return { min: 150000, max: 500000 }
  } else if (score >= 80) {
    // High
    return { min: 75000, max: 200000 }
  } else if (score >= 50) {
    // Medium
    return { min: 35000, max: 100000 }
  } else {
    // Low
    return { min: 15000, max: 50000 }
  }
}

// Determine score category
function getScoreCategory(score: number): LeadScoreCategory {
  if (score >= 120) return 'enterprise'
  if (score >= 80) return 'high'
  if (score >= 50) return 'medium'
  return 'low'
}

// Main scoring function
export function calculateLeadScore(formData: FormData): LeadScore {
  const breakdown = {
    companySize: 0,
    complexity: 0,
    timeline: 0,
    integrations: 0,
    userCount: 0,
  }

  // Score company size
  const companySize = formData.company_size || formData.team_size
  if (companySize && typeof companySize === 'string') {
    breakdown.companySize = COMPANY_SIZE_SCORES[companySize] || 0
  }

  // Score timeline/urgency
  const timeline = formData.timeline || formData.urgency
  if (timeline && typeof timeline === 'string') {
    breakdown.timeline = TIMELINE_SCORES[timeline] || 0
  }

  // Score user count (for applications)
  const userCount = formData.team_size || formData.user_count
  if (userCount && typeof userCount === 'string') {
    breakdown.userCount = USER_COUNT_SCORES[userCount] || 0
  }

  // Score integration complexity
  const integrations = formData.integration_needs || formData.integrations
  if (integrations && typeof integrations === 'string') {
    breakdown.integrations = INTEGRATION_COMPLEXITY_SCORES[integrations] || 0
  }

  // Score challenge/complexity
  const challenge = formData.biggest_challenge || formData.current_challenge || formData.current_friction
  if (challenge && typeof challenge === 'string') {
    breakdown.complexity = CHALLENGE_COMPLEXITY_SCORES[challenge] || 0
  }

  // Additional scoring for specific form types
  const hoursLost = formData.impact
  if (hoursLost && typeof hoursLost === 'string') {
    breakdown.complexity += HOURS_LOST_SCORES[hoursLost] || 0
  }

  const projectStage = formData.project_stage
  if (projectStage && typeof projectStage === 'string') {
    breakdown.complexity += PROJECT_STAGE_SCORES[projectStage] || 0
  }

  const applicationType = formData.application_type
  if (applicationType && typeof applicationType === 'string') {
    breakdown.complexity += APPLICATION_TYPE_SCORES[applicationType] || 0
  }

  const portalType = formData.portal_type
  if (portalType && typeof portalType === 'string') {
    breakdown.complexity += PORTAL_TYPE_SCORES[portalType] || 0
  }

  // Score checkbox fields (multiple selections = higher complexity)
  const checkboxFields = ['primary_systems', 'portal_features', 'current_systems']
  for (const field of checkboxFields) {
    const value = formData[field]
    if (Array.isArray(value)) {
      breakdown.integrations += value.length * 8 // 8 points per selected system
    }
  }

  // Calculate total
  const total = Object.values(breakdown).reduce((sum, val) => sum + val, 0)

  return {
    total,
    category: getScoreCategory(total),
    projectRange: calculateProjectRange(total),
    breakdown,
  }
}

// Format currency for display
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Get project range display string
export function getProjectRangeDisplay(score: LeadScore): string {
  return `${formatCurrency(score.projectRange.min)} - ${formatCurrency(score.projectRange.max)}`
}

// Get category display label
export function getCategoryLabel(category: LeadScoreCategory): string {
  const labels: { [key in LeadScoreCategory]: string } = {
    low: 'Starter Project',
    medium: 'Growth Project',
    high: 'Strategic Initiative',
    enterprise: 'Enterprise Transformation',
  }
  return labels[category]
}
