import type { ReactNode } from 'react'
import { SiteFooter } from '@/components/site-footer'
import { FooterTheme } from '@/components/redesign/footer-theme'

export default function SiteGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <FooterTheme>
        <SiteFooter />
      </FooterTheme>
    </>
  )
}
