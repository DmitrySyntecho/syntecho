import type { ReactNode } from 'react'
import { SiteFooter, dallasFooterContactContent } from '@/components/site-footer'

export default function DallasGroupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="rd-skin">
      {children}
      <SiteFooter contactContent={dallasFooterContactContent} />
    </div>
  )
}
