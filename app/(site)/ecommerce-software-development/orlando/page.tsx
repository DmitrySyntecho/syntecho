import type { Metadata } from 'next'
import { EcommerceSoftwareDevelopmentPage } from '@/components/ecommerce-software-development/ecommerce-software-development-page'
import { ecommerceCityPages } from '@/lib/ecommerce-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development/orlando',
  },
  title: 'Ecommerce Software Development Services in Orlando | Syntecho',
  description: 'Syntecho specializes in ecommerce software in Orlando, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  keywords: 'e-commerce software development compan in orlando, e-commerce software development compan in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('E-commerce Software Development Compan in Orlando | Syntecho', '/ecommerce-software-development/orlando'),
    title: 'E-commerce Software Development Compan in Orlando | Syntecho',
    description: 'Syntecho is a trusted e-commerce software development company offering custom online store development, marketplace platforms, and shopping solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/ecommerce-software-development/orlando',
  },
}

export default function EcommerceSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <EcommerceSoftwareDevelopmentPage config={ecommerceCityPages.orlando} />
    </main>
  )
}
