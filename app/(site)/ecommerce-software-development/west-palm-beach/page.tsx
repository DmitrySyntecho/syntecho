import type { Metadata } from 'next'
import { EcommerceSoftwareDevelopmentPage } from '@/components/ecommerce-software-development/ecommerce-software-development-page'
import { ecommerceCityPages } from '@/lib/ecommerce-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development/west-palm-beach',
  },
  title: 'Ecommerce Software Development Services in West Palm Beach | Syntecho',
  description: 'Syntecho specializes in ecommerce software in West Palm Beach, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  keywords: 'e-commerce software development com in west palm beach, e-commerce software development com in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('E-commerce Software Development Com in West Palm Beach | Syntecho', '/ecommerce-software-development/west-palm-beach'),
    title: 'E-commerce Software Development Com in West Palm Beach | Syntecho',
    description: 'Syntecho is a trusted e-commerce software development company offering custom online store development, marketplace platforms, Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/ecommerce-software-development/west-palm-beach',
  },
}

export default function EcommerceSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <EcommerceSoftwareDevelopmentPage config={ecommerceCityPages['west-palm-beach']} />
    </main>
  )
}
