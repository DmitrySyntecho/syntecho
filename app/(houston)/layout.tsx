import type { ReactNode } from 'react'
import { SiteFooter, houstonFooterContactContent } from '@/components/site-footer'

export default function HoustonGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <SiteFooter contactContent={houstonFooterContactContent} />
    </>
  )
}
