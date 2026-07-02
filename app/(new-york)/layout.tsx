import type { ReactNode } from 'react'
import { SiteFooter, newYorkFooterContactContent } from '@/components/site-footer'

export default function NewYorkGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <SiteFooter contactContent={newYorkFooterContactContent} />
    </>
  )
}
