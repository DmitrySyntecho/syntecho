import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Sitemap | Syntecho',
    description: 'A complete list of all pages on Syntecho.com — custom software development, AI solutions, ERP services, and more.',
    url: '/sitemap-page',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Sitemap | Syntecho', '/sitemap-page'),
  },
  title: 'Sitemap | Syntecho',
  description: 'A complete list of all pages on Syntecho.com — custom software development, AI solutions, ERP services, and more.',
  alternates: { canonical: '/sitemap-page' },
}

const sections = [
  {
    title: 'Services',
    links: [
      { name: 'Web Development', href: '/web-development' },
      { name: 'Web Development for Small Business', href: '/web-development/small-business' },
      { name: 'Enterprise Web Development', href: '/web-development/enterprise' },
      { name: 'Healthcare Web Development', href: '/web-development/healthcare-software' },
      { name: 'Real Estate Web Development', href: '/web-development/real-estate-software' },
      { name: 'Mobile App Development', href: '/mobile-app-development' },
      { name: 'Mobile App Development in New York', href: '/mobile-app-development/new-york' },
      { name: 'Mobile App Development in Chicago', href: '/mobile-app-development/chicago' },
      { name: 'Mobile App Development in Houston', href: '/mobile-app-development/houston' },
      { name: 'AI Software Development', href: '/ai-software-development' },
      { name: 'IT Consulting', href: '/it-consulting' },
      { name: 'IT Company', href: '/it-company' },
      { name: 'IT Services for Small Business', href: '/it-company/small-business' },
      { name: 'Enterprise IT Services & Solutions', href: '/it-company/enterprise' },
      { name: 'IT Services for Real Estate Industry', href: '/it-company/real-estate-software' },
      { name: 'IT Services for Education Industry', href: '/it-company/education-software' },
      { name: 'IT Services for Logistics & Supply Chain', href: '/it-company/logistics-software' },
      { name: 'IT Services for Energy Industry', href: '/it-company/energy-software' },
      { name: 'IT Services for Insurance Industry', href: '/it-company/insurance-software' },
      { name: 'IT Company in New York', href: '/it-company/new-york' },
      { name: 'IT Company in Chicago', href: '/it-company/chicago' },
      { name: 'IT Company in Houston', href: '/it-company/houston' },
      { name: 'IT Company in Cleveland', href: '/it-company/cleveland' },
      { name: 'IT Company in Dallas', href: '/it-company/dallas' },
      { name: 'IT Services', href: '/it-services' },
      { name: 'ERP Software Development', href: '/erp-software-development' },
      { name: 'SaaS Development', href: '/saas-development' },
      { name: 'Cloud Migration', href: '/cloud-migration' },
      { name: 'Data Analytics', href: '/data-analytics' },
      { name: 'Data Analytics Consulting', href: '/data-analytics-consulting' },
      { name: 'Software Consulting', href: '/software-consulting' },
      { name: 'IT Outsourcing', href: '/it-outsourcing' },
      { name: 'Offshore Software Development', href: '/offshore-software-development' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { name: 'Healthcare Software Development', href: '/healthcare-software-development' },
      { name: 'Fintech Software Development', href: '/fintech-software-development' },
      { name: 'Logistics Software Development', href: '/logistics-software-development' },
      { name: 'Ecommerce Software Development', href: '/ecommerce-software-development' },
      { name: 'Real Estate Software Development', href: '/real-estate-software-development' },
      { name: 'Insurance Software Development', href: '/insurance-software-development' },
      { name: 'Edtech Software Development', href: '/edtech-software-development' },
      { name: 'Telemedicine Software Development', href: '/telemedicine-software-development' },
      { name: 'Travel Software Development', href: '/travel-software-development' },
      { name: 'Enterprise Software Development', href: '/enterprise-software-development' },
      { name: 'Accounting Software Development', href: '/accounting-software-development' },
      { name: 'Automotive Software Development', href: '/automotive-software-development' },
      { name: 'Education Software Development', href: '/education-software-development' },
      { name: 'EHR Software Development', href: '/ehr-software-development' },
      { name: 'Energy Software Development', href: '/energy-software-development' },
      { name: 'Embedded Software Development', href: '/embedded-software-development' },
    ],
  },
  {
    title: 'ERP & Integrations',
    links: [
      { name: 'Odoo Development', href: '/odoo-development' },
      { name: 'NetSuite Development', href: '/netsuite-development' },
      { name: 'Odoo Integration', href: '/odoo-integration' },
      { name: 'Odoo + Shopify', href: '/odoo-integration/shopify' },
      { name: 'Odoo + QuickBooks', href: '/odoo-integration/quickbooks' },
      { name: 'Odoo + HubSpot', href: '/odoo-integration/hubspot' },
      { name: 'Odoo + Magento', href: '/odoo-integration/magento' },
      { name: 'Odoo + WooCommerce', href: '/odoo-integration/woocommerce' },
      { name: 'Odoo + SAP', href: '/odoo-integration/sap' },
      { name: 'Odoo + Microsoft 365', href: '/odoo-integration/microsoft-365' },
      { name: 'Odoo + Slack', href: '/odoo-integration/slack' },
      { name: 'Odoo + Freshdesk', href: '/odoo-integration/freshdesk' },
      { name: 'Odoo + Klaviyo', href: '/odoo-integration/klaviyo' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { name: 'All Solutions', href: '/solutions' },
      { name: 'AI Business Automation System', href: '/solutions/ai-business-automation-system' },
      { name: 'Business Intelligence Dashboard', href: '/solutions/business-intelligence-dashboard' },
      { name: 'Client Portal System', href: '/solutions/client-portal-system' },
      { name: 'ERP System Implementation', href: '/solutions/erp-system-implementation' },
      { name: 'Operations Management System', href: '/solutions/operations-management-system' },
      { name: 'Sales Automation System', href: '/solutions/sales-automation-system' },
      { name: 'IT Security Services', href: '/it-security-services' },
    ],
  },
  {
    title: 'Locations',
    links: [
      { name: 'All Locations', href: '/locations' },
      { name: 'West Palm Beach, FL (HQ)', href: '/west-palm-beach' },
      { name: 'Cleveland, OH', href: '/cleveland' },
      { name: 'Orlando, FL', href: '/orlando' },
      { name: 'Tampa, FL', href: '/tampa' },
      { name: 'Raleigh, NC', href: '/raleigh' },
      { name: 'Nashville, TN', href: '/nashville' },
      { name: 'Chicago, IL', href: '/chicago' },
      { name: 'Dallas, TX', href: '/dallas' },
      { name: 'Houston, TX', href: '/houston' },
      { name: 'Los Angeles, CA', href: '/locations/los-angeles' },
      { name: 'New York City, NY', href: '/new-york' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Team', href: '/team' },
      { name: 'How We Work', href: '/how-we-work' },
      { name: 'Platforms', href: '/platforms' },
      { name: 'Careers', href: '/careers' },
      { name: 'Contact', href: '/contact' },
      { name: 'Case Studies', href: '/work' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Blog', href: '/resources' },
      { name: 'Tools', href: '/tools' },
      { name: 'Comparisons', href: '/comparisons' },
      { name: 'Software Cost Calculator', href: '/tools/software-cost-calculator' },
      { name: 'What Is AI Automation?', href: '/resources/what-is-ai-automation' },
      { name: 'What Is an ERP System?', href: '/resources/what-is-erp-system' },
      { name: 'Custom Software Development Cost', href: '/resources/custom-software-development-cost' },
      { name: 'ERP Implementation Cost', href: '/resources/erp-implementation-cost' },
      { name: 'AI Automation Cost', href: '/resources/ai-automation-cost' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Terms of Service', href: '/terms-of-service' },
    ],
  },
]

export default function SitemapPage() {
  return (
    <main>
      <PageHero kicker="Sitemap" title="All Pages" description="A complete directory of all pages on Syntecho.com." />

      <section className="rd rd-white py-20 md:py-24">
        <div className="rd-container grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="mb-4 border-b pb-3 font-mono text-[13px]" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-accent)' }}>
                {section.title}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[15px] leading-snug transition-colors hover:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text-2)' }}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
