import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/work',
  },
  title: 'Our Work | Custom Software Case Studies | Syntecho',
  description: 'Explore Syntecho\'s portfolio of custom software development, ERP integrations, and IT consulting case studies.',
  openGraph: {
    title: 'Our Work | Custom Software Case Studies | Syntecho',
    description: 'Explore Syntecho\'s portfolio of custom software development, ERP integrations, and IT consulting case studies.',
    type: 'website',
  },
}

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
