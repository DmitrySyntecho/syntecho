import type { ReactNode } from 'react'
import { SiteFooter } from '@/components/site-footer'
import { FooterTheme } from '@/components/redesign/footer-theme'
import { MobileDock } from '@/components/redesign/mobile-dock'

export default function SiteGroupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="rd-skin">
      {children}
      <FooterTheme>
        <SiteFooter />
      </FooterTheme>
      <MobileDock />
    </div>
  )
}
