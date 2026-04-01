'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

interface BreadcrumbItem {
  name: string
  href: string
}

interface BreadcrumbSchemaProps {
  items?: BreadcrumbItem[]
  currentPageTitle: string
}

// URL to readable name mapping
const urlToName: Record<string, string> = {
  'it-services': 'IT Services',
  'web-development': 'Web Development',
  'mobile-app-development': 'Mobile App Development',
  'it-consulting': 'IT Consulting',
  'custom-software-development': 'Custom Software Development',
  'ai-software-development': 'AI Software Development',
  'saas-development': 'SaaS Development',
  'enterprise-software-development': 'Enterprise Software Development',
  'healthcare-software-development': 'Healthcare Software',
  'fintech-software-development': 'Fintech Software',
  'logistics-software-development': 'Logistics Software',
  'data-analytics': 'Data Analytics',
  'offshore-software-development': 'Offshore Development',
  'it-outsourcing': 'IT Outsourcing',
  'cloud-migration': 'Cloud Migration',
  'erp-software-development': 'ERP Software',
  'netsuite-development': 'NetSuite Development',
  'odoo-development': 'Odoo Development',
  'odoo-integration': 'Odoo Integration',
  'ehr-software-development': 'EHR Software',
  'telemedicine-software-development': 'Telemedicine Software',
  'embedded-software-development': 'Embedded Software',
  'iot-software-development': 'IoT Software',
  'ecommerce-software-development': 'E-commerce Software',
  'insurance-software-development': 'Insurance Software',
  'automotive-software-development': 'Automotive Software',
  'education-software-development': 'Education Software',
  'real-estate-software-development': 'Real Estate Software',
  'travel-software-development': 'Travel Software',
  'energy-management-software': 'Energy Management Software',
  'accounting-software-development': 'Accounting Software',
  'software-consulting': 'Software Consulting',
  'data-analytics-consulting': 'Data Analytics Consulting',
  'nearshore-ai-development': 'Nearshore AI Development',
  'saas-brand-identity': 'SaaS Brand Identity',
  'inventory-management-software': 'Inventory Management Software',
  'hr-management-software': 'HR Management Software',
  'it-security-services': 'IT Security Services',
  'contact': 'Contact',
  'about': 'About',
  'work': 'Our Work',
  'how-we-work': 'How We Work',
}

export function BreadcrumbSchema({ items, currentPageTitle }: BreadcrumbSchemaProps) {
  const pathname = usePathname()
  
  // Auto-generate breadcrumb items from pathname if not provided
  const breadcrumbItems: BreadcrumbItem[] = items || (() => {
    const segments = pathname.split('/').filter(Boolean)
    return segments.slice(0, -1).map((segment, index) => ({
      name: urlToName[segment] || segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      href: '/' + segments.slice(0, index + 1).join('/'),
    }))
  })()
  
  // Build schema.org breadcrumb list
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://syntecho.com',
      },
      ...breadcrumbItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.name,
        item: `https://syntecho.com${item.href}`,
      })),
      {
        '@type': 'ListItem',
        position: breadcrumbItems.length + 2,
        name: currentPageTitle,
        item: `https://syntecho.com${pathname}`,
      },
    ],
  }

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      
      {/* Visual Breadcrumb */}
      <nav aria-label="Breadcrumb" className="py-4">
        <ol className="flex items-center gap-2 text-sm text-slate-500">
          <li>
            <Link href="/" className="flex items-center hover:text-violet-600 transition-colors">
              <Home className="h-4 w-4" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {breadcrumbItems.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <ChevronRight className="h-4 w-4 text-slate-300" />
              <Link href={item.href} className="hover:text-violet-600 transition-colors">
                {item.name}
              </Link>
            </li>
          ))}
          <li className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4 text-slate-300" />
            <span className="text-slate-900 font-medium">{currentPageTitle}</span>
          </li>
        </ol>
      </nav>
    </>
  )
}
