import type { Metadata } from 'next'
import { AreasWeServe } from '@/components/areas-we-serve'
import { AccountingSoftwareDevelopmentPage } from '@/components/accounting-software-development/accounting-software-development-page'
import {
  accountingMainFaqs,
  accountingMainPageConfig,
} from '@/lib/accounting-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/accounting-software-development',
  },
  title: 'Custom Accounting Software Development in USA | Syntecho',
  description:
    'Syntecho specializes in custom accounting software in the USA for finance teams and enterprises seeking tailored financial management and reporting solutions.',
  openGraph: {
    images: ogImage('Custom Accounting Software Development in USA | Syntecho', '/accounting-software-development'),
    title: 'Custom Accounting Software Development in USA | Syntecho',
    description:
      'Syntecho specializes in custom accounting software in the USA for finance teams and enterprises seeking tailored financial management and reporting solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/accounting-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: accountingMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/accounting-software-development/chicago' },
  { name: 'Cleveland', href: '/accounting-software-development/cleveland' },
  { name: 'Dallas', href: '/accounting-software-development/dallas' },
  { name: 'Houston', href: '/accounting-software-development/houston' },
  { name: 'New York', href: '/accounting-software-development/new-york' },
]

export default function AccountingSoftwareDevelopmentMainPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AccountingSoftwareDevelopmentPage config={accountingMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our custom accounting software development coverage across key U.S. markets"
      />
    </main>
  )
}
