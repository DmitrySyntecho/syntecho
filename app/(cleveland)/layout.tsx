import type { ReactNode } from 'react'
import { SiteFooter, clevelandFooterContactContent } from '@/components/site-footer'

export default function ClevelandGroupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="rd-skin">
      {children}
      <SiteFooter contactContent={clevelandFooterContactContent} />
    </div>
  )
}
