import type { Metadata } from 'next'
import { EcommerceSoftwareDevelopmentPage } from '@/components/ecommerce-software-development/ecommerce-software-development-page'
import { ecommerceCityPages } from '@/lib/ecommerce-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development/raleigh',
  },
  title: 'Ecommerce Software Development Services in Raleigh | Syntecho',
  description: 'Syntecho specializes in ecommerce software in Raleigh, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  keywords: 'e-commerce software development compan in raleigh, e-commerce software development compan in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('E-commerce Software Development Compan in Raleigh | Syntecho', '/ecommerce-software-development/raleigh'),
    title: 'E-commerce Software Development Compan in Raleigh | Syntecho',
    description: 'Syntecho is a trusted e-commerce software development company offering custom online store development, marketplace platforms, and shopping solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/ecommerce-software-development/raleigh',
  },
}

export default function EcommerceSoftwareDevelopmentRaleighPage() {
  return (
    <main>
      <EcommerceSoftwareDevelopmentPage config={ecommerceCityPages.raleigh} />
    </main>
  )
}
