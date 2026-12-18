import type { Metadata } from 'next'
import { EcommerceSoftwareDevelopmentPage } from '@/components/ecommerce-software-development/ecommerce-software-development-page'
import { ecommerceCityPages } from '@/lib/ecommerce-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development/nashville',
  },
  title: 'Ecommerce Software Development Services in Nashville | Syntecho',
  description: 'Syntecho specializes in ecommerce software in Nashville, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  keywords: 'e-commerce software development comp in nashville, e-commerce software development comp in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('E-commerce Software Development Comp in Nashville | Syntecho', '/ecommerce-software-development/nashville'),
    title: 'E-commerce Software Development Comp in Nashville | Syntecho',
    description: 'Syntecho is a trusted e-commerce software development company offering custom online store development, marketplace platforms, and Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/ecommerce-software-development/nashville',
  },
}

export default function EcommerceSoftwareDevelopmentNashvillePage() {
  return (
    <main>
      <EcommerceSoftwareDevelopmentPage config={ecommerceCityPages.nashville} />
    </main>
  )
}
