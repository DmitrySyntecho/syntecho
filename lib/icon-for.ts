/**
 * Picks one of our flat Higgsfield icons (public/icons/home/<name>.svg) for a
 * card by reading its title/description. First matching rule wins.
 */
const RULES: [RegExp, string][] = [
  [/\b(ai|machine learning|ml|llm|gpt|neural|intelligen|agent|chatbot|nlp|predict)/i, 'ai'],
  [/automat|workflow automation|rpa|bot\b/i, 'automation'],
  [/secur|complian|hipaa|soc ?2|gdpr|encrypt|privacy|audit|risk|fraud|protect/i, 'privacy'],
  [/cloud|aws|azure|gcp|migrat|serverless|devops|kubernetes|infrastructure/i, 'cloud'],
  [/mobile|ios|android|app store|react native|flutter/i, 'mobile'],
  [/web|website|front-?end|pwa|seo|cms|wordpress/i, 'web'],
  [/data|analytic|dashboard|report|bi\b|warehouse|etl|insight|metric|kpi|visuali/i, 'data'],
  [/erp|odoo|netsuite|inventory|manufactur|supply/i, 'erp'],
  [/integrat|api|connect|sync|webhook|middleware/i, 'workflows'],
  [/crm|sales|lead|pipeline|deal|funnel/i, 'sales'],
  [/portal|client|customer|patient portal|self-service/i, 'portal'],
  [/payment|billing|invoice|financ|bank|lend|loan|fintech|account/i, 'finance'],
  [/health|medical|clinic|ehr|emr|patient|telemed/i, 'healthcare'],
  [/logistic|shipping|fleet|dispatch|route|warehouse|delivery/i, 'logistics'],
  [/real estate|property|tenant|lease|listing/i, 'realestate'],
  [/insur|claim|underwrit|policy/i, 'insurance'],
  [/educat|learn|lms|student|course|school|edtech/i, 'education'],
  [/energy|utility|grid|solar|power/i, 'energy'],
  [/e-?commerce|shop|store|cart|checkout|retail/i, 'ecommerce'],
  [/travel|booking|reservation|hotel|flight/i, 'travel'],
  [/automotive|vehicle|dealer|car\b|fleet/i, 'automotive'],
  [/saas|multi-?tenant|subscription|platform/i, 'saas'],
  [/enterprise|scal|large/i, 'enterprise'],
  [/support|maintenan|monitor|help ?desk|24\/7|sla|uptime/i, 'support'],
  [/team|staff|engineer|developer|talent|hire|dedicated/i, 'team'],
  [/outsourc|offshore|nearshore|remote/i, 'outsourcing'],
  [/consult|strateg|advis|roadmap|assessment/i, 'consulting'],
  [/discover|research|requirement|analysis|audit/i, 'discovery'],
  [/architect|design system|blueprint|plan/i, 'architecture'],
  [/build|develop|code|engineer|custom/i, 'build'],
  [/test|qa|launch|deploy|release|go-?live/i, 'launch'],
  [/speed|fast|perform|optimi/i, 'visibility'],
  [/design|ux|ui\b|brand/i, 'web'],
  [/contact|call|email|chat|communicat/i, 'contact'],
  [/event|schedul|calendar|booking/i, 'events'],
  [/market|campaign|agency|advertis/i, 'marketing'],
  [/construct|contractor|trade|field/i, 'construction'],
  [/professional|firm|legal|law|consulting firm/i, 'professional'],
  [/compare|vs\b|versus|alternative/i, 'compare'],
  [/case stud|result|success|proven/i, 'cases'],
  [/tool|calculat|estimat/i, 'tools'],
  [/visib|real-?time|track|transparen/i, 'visibility'],
]

export function iconFor(...texts: (string | undefined | null)[]): string {
  const hay = texts.filter(Boolean).join(' · ')
  for (const [re, name] of RULES) if (re.test(hay)) return name
  return 'custom'
}

/** All icons whose rule matches, title matches first, then description. */
function candidates(title?: string, text?: string): string[] {
  const out: string[] = []
  for (const hay of [title, text]) {
    if (!hay) continue
    for (const [re, name] of RULES) if (re.test(hay) && !out.includes(name)) out.push(name)
  }
  return out
}

const SPARE = ['custom', 'build', 'architecture', 'discovery', 'workflows', 'launch', 'support', 'visibility', 'tools', 'data-infra']

/** One icon per card, avoiding repeats inside the same grid where possible. */
export function iconsForList(items: { title?: string; text?: string; icon?: string }[]): string[] {
  const used = new Set<string>()
  return items.map((it) => {
    if (it.icon) {
      used.add(it.icon)
      return it.icon
    }
    const c = candidates(it.title, it.text)
    const pick = c.find((n) => !used.has(n)) ?? SPARE.find((n) => !used.has(n)) ?? c[0] ?? 'custom'
    used.add(pick)
    return pick
  })
}

export const iconSrc = (name: string) => `/icons/home/${name}.svg`
