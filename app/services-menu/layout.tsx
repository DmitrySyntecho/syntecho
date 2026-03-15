import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services Menu - Complete Pricing & Timeline | Syntheco',
  description: 'Browse our complete service menu with transparent pricing, timelines, and scope. From business systems engineering to custom software development and AI automation.',
  keywords: 'software development services, business systems, custom software, automation, integration, pricing, timeline',
  openGraph: {
    title: 'Services Menu - Syntheco',
    description: 'Complete engineering services menu with pricing and timelines',
    type: 'website',
  },
}

export default function ServicesMenuLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
