import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

const platforms = {
  'shopify': 'Shopify',
  'quickbooks': 'QuickBooks',
  'magento': 'Magento',
  'hubspot': 'HubSpot',
  'sap': 'SAP',
  'woocommerce': 'WooCommerce',
  'google': 'Google Workspace',
  'microsoft-365': 'Microsoft 365',
  'klaviyo': 'Klaviyo',
  'freshdesk': 'Freshdesk',
  'slack': 'Slack',
  '3cx': '3CX',
} as const

type PlatformKey = keyof typeof platforms

const getPlatformName = (slug: string): string => platforms[slug as PlatformKey] || slug

export async function generateMetadata({
  params,
}: {
  params: { platform: string }
}): Promise<Metadata> {
  const platformName = getPlatformName(params.platform)

  return {
    title: `Odoo ${platformName} Integration | Syntecho`,
    description: `Seamlessly connect Odoo with ${platformName}. Syntecho provides custom Odoo ${platformName} integration services to automate your workflows and sync your data in real time.`,
    keywords: `Odoo integration, Odoo ${platformName} integration, API integration, workflow automation`,
    openGraph: {
      title: `Odoo ${platformName} Integration | Syntecho`,
      description: `Seamlessly connect Odoo with ${platformName}. Syntecho provides custom Odoo ${platformName} integration services to automate your workflows.`,
      type: 'website',
    },
  }
}

const relatedServices = [
  { title: 'Odoo Development', description: 'Custom Odoo ERP development', href: '/odoo-development/' },
  { title: 'API Integration Services', description: 'Seamless integrations', href: '/services/api-integration-services/' },
]

export default function OdooPlatformIntegrationPage({
  params,
}: {
  params: { platform: string }
}) {
  const platformName = getPlatformName(params.platform)

  return (
    <main>
      <HeroWithAnimation
        title={`Odoo ${platformName} Integration Services for Automated Workflows`}
        description={`Connect Odoo with ${platformName} to automate workflows, eliminate manual data entry, and create seamless business operations.`}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
