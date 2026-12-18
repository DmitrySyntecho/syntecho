import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HeroWithAnimation } from '@/components/hero-with-animation';
import { RelatedServices } from '@/components/related-services';
import { AreasWeServe } from '@/components/areas-we-serve';
import { ogImage } from '@/lib/og'

const platforms = {
  shopify: 'Shopify',
  quickbooks: 'QuickBooks',
  magento: 'Magento',
  hubspot: 'HubSpot',
  sap: 'SAP',
  woocommerce: 'WooCommerce',
  google: 'Google Workspace',
  'microsoft-365': 'Microsoft 365',
  klaviyo: 'Klaviyo',
  freshdesk: 'Freshdesk',
  slack: 'Slack',
  '3cx': '3CX',
} as const;

type PlatformKey = keyof typeof platforms;

function isPlatformKey(slug: string): slug is PlatformKey {
  return slug in platforms;
}

function getPlatformName(slug: string): string {
  if (!isPlatformKey(slug)) {
    notFound();
  }

  return platforms[slug];
}

export async function generateStaticParams(): Promise<Array<{ platform: PlatformKey }>> {
  return Object.keys(platforms).map((platform) => ({
    platform: platform as PlatformKey,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ platform: string }> }): Promise<Metadata> {
  const { platform } = await params;
  const platformName = getPlatformName(platform);
  const canonicalPath = `/odoo-integration/${platform}`;
  const title = `Odoo ${platformName} Integration | Syntecho`;
  const description = `Seamlessly connect Odoo with ${platformName}. Syntecho provides custom Odoo ${platformName} integration services to automate your workflows and sync your data in real time.`;

  return {
    alternates: {
      canonical: canonicalPath,
    },
    title,
    description,
    keywords: `Odoo integration, Odoo ${platformName} integration, API integration, workflow automation`,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.syntecho.com${canonicalPath}`,
      images: ogImage(title, canonicalPath),
    },
  };
}

const relatedServices = [
  { title: 'Odoo Development', description: 'Custom Odoo ERP development', href: '/odoo-development/' },
  {
    title: 'API Integration Services',
    description: 'Seamless integrations',
    href: '/services/api-integration-services/',
  },
];

export default async function OdooPlatformIntegrationPage({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const platformName = getPlatformName(platform);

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
  );
}
