import type { ReactNode } from 'react'
import { SiteFooter, chicagoFooterContactContent } from '@/components/site-footer'

export default function ChicagoGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <SiteFooter contactContent={chicagoFooterContactContent} />
    </>
  )
}
