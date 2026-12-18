import type { ReactNode } from 'react'
import { SiteFooter, newYorkFooterContactContent } from '@/components/site-footer'

export default function NewYorkGroupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="rd-skin">
      {children}
      <SiteFooter contactContent={newYorkFooterContactContent} />
    </div>
  )
}
