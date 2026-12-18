import type { ReactNode } from 'react'
import { SiteFooter, chicagoFooterContactContent } from '@/components/site-footer'

export default function ChicagoGroupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="rd-skin">
      {children}
      <SiteFooter contactContent={chicagoFooterContactContent} />
    </div>
  )
}
