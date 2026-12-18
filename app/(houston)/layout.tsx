import type { ReactNode } from 'react'
import { SiteFooter, houstonFooterContactContent } from '@/components/site-footer'

export default function HoustonGroupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="rd-skin">
      {children}
      <SiteFooter contactContent={houstonFooterContactContent} />
    </div>
  )
}
