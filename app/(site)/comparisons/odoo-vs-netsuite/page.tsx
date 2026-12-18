import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Odoo vs NetSuite Comparison | Syntecho',
    description: 'Compare Odoo vs NetSuite on features, pricing, ease of use, customization, and best use cases to choose the right ERP for your business.',
    url: '/comparisons/odoo-vs-netsuite',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Odoo vs NetSuite Comparison | Syntecho', '/comparisons/odoo-vs-netsuite'),
  },
  alternates: {
    canonical: '/comparisons/odoo-vs-netsuite',
  },
  title: 'Odoo vs NetSuite Comparison | Syntecho',
  description: 'Compare Odoo vs NetSuite on features, pricing, ease of use, customization, and best use cases to choose the right ERP for your business.',
  keywords: 'odoo vs netsuite, odoo netsuite comparison, erp comparison, odoo vs netsuite features',
}

export default function OdooVsNetSuite() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Odoo vs NetSuite',
          description: 'Compare Odoo vs NetSuite features, pricing, and best use cases.',
        })}
      </script>
      <main>
        <PageHero
          kicker="Comparisons"
          title="Odoo vs NetSuite"
          description="Compare Odoo vs NetSuite features, pricing, and best use cases."
          cta={{ label: 'Get ERP Consulting', href: '/services/erp-consulting-services' }}
          scene="compare"
        />
      </main>
    </>
  )
}
