import type { Metadata } from 'next'
import { EcommerceSoftwareDevelopmentPage } from '@/components/ecommerce-software-development/ecommerce-software-development-page'
import { ecommerceCityPages } from '@/lib/ecommerce-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development/tampa',
  },
  title: 'Ecommerce Software Development Services in Tampa | Syntecho',
  description: 'Syntecho specializes in ecommerce software in Tampa, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  keywords: 'e-commerce software development company in tampa, e-commerce software development company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('E-commerce Software Development Company in Tampa | Syntecho', '/ecommerce-software-development/tampa'),
    title: 'E-commerce Software Development Company in Tampa | Syntecho',
    description: 'Syntecho is a trusted e-commerce software development company offering custom online store development, marketplace platforms, and shopping solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/ecommerce-software-development/tampa',
  },
}

export default function EcommerceSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <EcommerceSoftwareDevelopmentPage config={ecommerceCityPages.tampa} />
    </main>
  )
}
